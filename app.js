const express = require('express');
const { exec } = require('child_process');
const path = require('path');
const multer = require('multer');
const fs = require('fs');

const app = express();
app.use(express.json());

// Cấu hình Multer để lưu file Excel upload đè thẳng vào file TestData.xlsx
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, process.cwd()); // Lưu ngay tại thư mục gốc dự án
    },
    filename: function (req, file, cb) {
        cb(null, 'TestData.xlsx'); // Ép tên file thành TestData.xlsx để đè lên file cũ
    }
});
const upload = multer({ storage: storage });


app.get('/', (req, res) => {
    res.send(`
        <html>
        <head>
            <title>Aware QA - Secure Automation Panel</title>
            <style>
                body { font-family: Arial, sans-serif; text-align: center; margin-top: 40px; background: #f8f9fa; color: #333; }
                .container { max-width: 500px; margin: auto; padding: 30px; background: white; border-radius: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); }
                .btn-download { display: inline-block; padding: 10px 20px; background: #007bff; color: white; text-decoration: none; border-radius: 4px; margin-bottom: 25px; font-weight: bold; }
                .btn-download:hover { background: #0056b3; }
                .btn-run { width: 100%; padding: 15px; font-size: 18px; color: white; background: #28a745; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 15px; }
                .btn-run:hover { background: #218838; }
                input[type="text"], input[type="file"] { width: 100%; padding: 10px; margin-bottom: 15px; box-sizing: border-box; border: 1px solid #ccc; border-radius: 4px; }
                label { display: block; text-align: left; margin-bottom: 5px; font-weight: bold; }
                .status { margin-top: 15px; font-weight: bold; color: #0056b3; min-height: 20px; }
            </style>
        </head>
        <body>
            <div class="container">
                <h2>SYSTEM AUTOMATION</h2>
                <hr style="border: 0; border-top: 1px solid #eee; margin-bottom: 20px;">

                <label>Step 1: Download the latest data sample from the server</label>
                <a href="/download-excel" class="btn-download">DOWNLOAD CONFIGURATION EXCEL FILE</a>

                <form id="uploadForm" enctype="multipart/form-data">
                    <label>Step 2: Enter your Wi-Fi IP address</label>
                    <input type="text" id="deviceIp" name="udid" placeholder="Example: 10.7.8.207:5555" required>

                    <label>Step 3: Select the Excel file you have edited the data in</label>
                    <input type="file" id="excelFile" name="excel" accept=".xlsx" required>

                    <button type="button" class="btn-run" onclick="submitAndRun()"> Upload data and run tests</button>
                </form>

                <div id="status" class="status"></div>
            </div>

            <script>
                function submitAndRun() {
                    const ip = document.getElementById('deviceIp').value;
                    const fileInput = document.getElementById('excelFile');

                    if (!ip || fileInput.files.length === 0) {
                        return alert('Please enter the full IP address and select the Excel file!');
                    }

                    document.getElementById('status').innerText = 'Uploading files to the server and enabling background testing...';

                    const formData = new FormData();
                    formData.append('udid', ip);
                    formData.append('excel', fileInput.files[0]);

                    fetch('/run-secure', {
                        method: 'POST',
                        body: formData
                    }).then(res => {
                        if(res.ok) {
                            document.getElementById('status').innerText = 'Testing in progress! Please monitor your phone screen';
                        } else {
                            document.getElementById('status').innerText = 'An error occurred while sending the data!';
                        }
                    });
                }
            </script>
        </body>
        </html>
    `);
});
// API hỗ trợ tải file Excel từ máy Server về máy
app.get('/download-excel', (req, res) => {
    const filePath = path.resolve(process.cwd(), 'TestData.xlsx');
    if (fs.existsSync(filePath)) {
        res.download(filePath);
    } else {
        res.status(404).send("The file TestData.xlsx was not found on the server!");
    }
});

// API nhận file Excel, đè lên Server và kích hoạt chạy test
app.post('/run-secure', upload.single('excel'), (req, res) => {
    const targetUdid = req.body.udid;
    console.log(`[+] Received the new Excel file and assigned the run command to the device: ${targetUdid}`);
    res.sendStatus(200);

    // Kích hoạt chạy lệnh test
    exec(`set TARGET_UDID=${targetUdid} && npm run run-all`, (err, stdout, stderr) => {
        if (err) console.error(err);
        // Test xong tự biên dịch báo cáo Allure
        exec('npm run generate-report && npm run open-report');
    });
});

app.listen(3000, '0.0.0.0', () => {
    console.log('[+] Server Automation is running on port http://localhost:3000/');
});
