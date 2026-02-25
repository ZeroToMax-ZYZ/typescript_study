// 2. 创建一个符合 User 接口规范的数据对象
var currentUser = {
    name: "前端探索者",
    role: "Developer",
    greeting: "欢迎来到 TypeScript 的世界！"
};
// 3. 获取 DOM 元素，并使用 'as' 进行类型断言
// 告诉 TS："相信我，这是一个 HTML 的 div 元素"
var appDiv = document.getElementById("app");
// 4. 渲染内容到页面上
if (appDiv) {
    appDiv.innerHTML = "\n    <div style=\"font-family: sans-serif; text-align: center; margin-top: 50px;\">\n      <h1 style=\"color: #3178C6;\">".concat(currentUser.greeting, "</h1>\n      <p>\u4F60\u597D\uFF0C<strong>").concat(currentUser.name, "</strong>\uFF01\u4F60\u7684\u89D2\u8272\u662F\uFF1A").concat(currentUser.role, "</p>\n      <button id=\"clickMeBtn\" style=\"padding: 10px 20px; background-color: #3178C6; color: white; border: none; border-radius: 5px; cursor: pointer;\">\n        \u70B9\u6211\u6D4B\u8BD5\u4EA4\u4E92\n      </button>\n    </div>\n  ");
    // 5. 绑定事件监听器，同样需要类型断言
    var btn = document.getElementById("clickMeBtn");
    btn.addEventListener("click", function () {
        alert("恭喜！TypeScript 编译成功并在浏览器中运行啦！🎉");
    });
}
