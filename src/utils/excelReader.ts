import * as XLSX from 'xlsx';
import * as path from 'path';

export interface ITestData {
    TC_ID: string;
    Link: string;
    Project: string;
    DeviceName: string;
    Email: string;
    InviteCode: string;
    VersionLow: string;
    VersionHigh: string;
    Expect: string;
    Actual:string;
}

export function getTestData(): Record<string, ITestData> {
    const filePath = path.resolve(process.cwd(), 'TestData.xlsx');
    const workbook = XLSX.readFile(filePath);
    
    const sheetName = workbook.SheetNames[1]!;
    const worksheet = workbook.Sheets[sheetName]!;
    const rawRows = XLSX.utils.sheet_to_json<any>(worksheet);
    
    const dataMap: Record<string, ITestData> = {};

    rawRows.forEach(row => {
        if (!row.TC_ID || !row.Input) return;

        // XÓA SẠCH KHOẢNG TRẮNG VÀ VIẾT HOA ĐỂ TRÁNH LỖI GÕ THỪA CỦA QA
        const cleanKey = String(row.TC_ID).replace(/\s+/g, '').toUpperCase();

        const testDataObj: ITestData = {
            TC_ID: String(row.TC_ID).trim(),
            Link: '', Project: '', DeviceName: '', Email: '',
            InviteCode: '', VersionLow: '', VersionHigh: '',
            Expect: '', Actual: row.Actual ? String(row.Actual).trim() : ''
        };

        const valueParts = row.Input.split(';').map((p: string) => p.trim());
        const notePattern = row.Note ? row.Note.trim() : "Link;Project;DeviceName;Email;Expect";
        const keyParts = notePattern.split(';').map((p: string) => p.trim());

        keyParts.forEach((key: string, index: number) => {
            const value = valueParts[index];
            if (!value) return; 

            const lowerKey = key.toLowerCase();
            if (lowerKey === 'link') testDataObj.Link = value;
            else if (lowerKey === 'project') testDataObj.Project = value;
            else if (lowerKey === 'devicename') testDataObj.DeviceName = value;
            else if (lowerKey === 'email') testDataObj.Email = value;
            else if (lowerKey === 'invitecode') testDataObj.InviteCode = value;
            else if (lowerKey === 'versionlow') testDataObj.VersionLow = value;
            else if (lowerKey === 'versionhigh') testDataObj.VersionHigh = value;
            else if (lowerKey === 'expect') testDataObj.Expect = value;
        });

        dataMap[cleanKey] = testDataObj;
    });

    return dataMap;
};
export function updateExcelResult(tcId: string, actualResult: string): void {
    const filePath = path.resolve(process.cwd(), 'TestData.xlsx');
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0]!;
    const worksheet = workbook.Sheets[sheetName]!;

    // Chuyển sheet thành mảng JSON để tiện chỉnh sửa
    const rawData = XLSX.utils.sheet_to_json<any>(worksheet);

    // Tìm dòng tương ứng với TC_ID và ghi đè cột Actual
    let isFound = false;
    for (const row of rawData) {
        if (row.TC_ID && row.TC_ID.trim() === tcId.trim()) {
            row.Actual = actualResult; // Tự động thêm/ghi đè vào cột 'Actual'
            isFound = true;
            break;
        }
    }

    if (isFound) {
        const customHeaderOrder = [
            "TC_ID", 
            "Link", 
            "Project", 
            "DeviceName", 
            "Email",
            "VersionHigh", 
            "VersionLow", 
            "InviteCode",
            "Expect", 
            "Actual"
        ];

        // Cập nhật lại dữ liệu mới
        const newWorksheet = XLSX.utils.json_to_sheet(rawData,{ header: customHeaderOrder });
        workbook.Sheets[sheetName] = newWorksheet;

        // Ghi đè
        XLSX.writeFile(workbook, filePath);
        console.log(`[Excel] Đã cập nhật Actual cho ${tcId}: -> ${actualResult}`);
    } else {
        console.error(`[Excel] Không tìm thấy TC_ID: ${tcId} để ghi kết quả.`);
    }
}