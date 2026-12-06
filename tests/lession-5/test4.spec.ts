import { test } from '@playwright/test'

test("Add personal notes", async ({ page }) => {
    const notes = [
        { title: "Sắp có thêm tuyến cáp quang biển tư nhân tại Việt Nam", content: "Tuyến cáp quang biển MViSTA do Stavian tham gia đầu tư sẽ kết nối Việt Nam với Thái Lan, Malaysia và Singapore, dự kiến đưa vào khai thác năm 2029." },
        { title: "Mô hình OpenAI có thể giải mã một bí ẩn lịch sử", content: "ChatGPT 6.2 Astra được sử dụng để xác định danh tính một họa sĩ vô danh" },
        { title: "Gigabyte điều tra tủ máy ở Trung Quốc lắp chip Nvidia bị cấm", content: "Theo hãng phần cứng AI Đài Loan Gigabyte, tủ máy chủ tại Thượng Hải bị phát hiện có lắp chip Nvidia, vốn phải giao cho một khách hàng Malaysia." },
        { title: "title 4", content: "content 4" },
        { title: "title 5", content: "content 5" },
    ];
    await test.step("Vao playwright.vn > Lesson 4", async () => {
        await page.goto("https://material.playwrightvn.com/");
        await page.locator("//a[@href='04-xpath-personal-notes.html']").click()
    })
    await test.step("Thêm mới 10 note có nội dung là tiêu đề và một phần ngắn", async () => {
        for (const note of notes) {
            await page.locator("//input[@id='note-title']").fill(note.title);
            await page.locator("//textarea[@id='note-content']").fill(note.content);
            await page.locator("//button[@id='add-note']").click();
        }
    })
    await test.step("Search theo tiêu đề", async () => {
        await page.locator("//input[@id='search']").fill('OpenAI')
    })
})