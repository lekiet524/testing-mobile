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
    // Đường dẫn tìm đến file TestData.xlsx ở thư mục gốc
    const filePath = path.resolve(process.cwd(), 'TestData.xlsx');
    const workbook = XLSX.readFile(filePath);
    
    // Lấy Sheet đầu tiên trong file Excel
    const sheetName = workbook.SheetNames[0]!;
    const worksheet = workbook.Sheets[sheetName]!;
    
    // Chuyển đổi dữ liệu sheet thành mảng JSON
    const rawData = XLSX.utils.sheet_to_json<ITestData>(worksheet);
    
    // Chuyển mảng thành một Object Map lấy TC_ID làm Key để dễ tìm kiếm
    const dataMap: Record<string, ITestData> = {};
    rawData.forEach(row => {
        if (row.TC_ID) {
            dataMap[row.TC_ID.trim()] = row;
        }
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