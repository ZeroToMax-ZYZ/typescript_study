// 1. 定义一个接口（Interface），规范数据的形状
interface User {
  name: string;
  role: string;
  greeting: string;
}

// 2. 创建一个符合 User 接口规范的数据对象
const currentUser: User = {
  name: "前端探索者",
  role: "Developer",
  greeting: "欢迎来到 TypeScript 的世界！"
};

// 3. 获取 DOM 元素，并使用 'as' 进行类型断言
// 告诉 TS："相信我，这是一个 HTML 的 div 元素"
const appDiv = document.getElementById("app") as HTMLDivElement;

// 4. 渲染内容到页面上
if (appDiv) {
  appDiv.innerHTML = `
    <div style="font-family: sans-serif; text-align: center; margin-top: 50px;">
      <h1 style="color: #3178C6;">${currentUser.greeting}</h1>
      <p>你好，<strong>${currentUser.name}</strong>！你的角色是：${currentUser.role}</p>
      <button id="clickMeBtn" style="padding: 10px 20px; background-color: #3178C6; color: white; border: none; border-radius: 5px; cursor: pointer;">
        点我测试交互
      </button>
    </div>
  `;

  // 5. 绑定事件监听器，同样需要类型断言
  const btn = document.getElementById("clickMeBtn") as HTMLButtonElement;
  btn.addEventListener("click", () => {
    alert("恭喜！TypeScript 编译成功并在浏览器中运行啦！🎉");
  });
}