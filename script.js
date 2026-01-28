// ===== 1. "了解更多"按钮点击 → 滚动到关于我们 =====
let learnMoreBtn = document.querySelector("header button");

learnMoreBtn.addEventListener("click", function() {
    document.querySelector("#about").scrollIntoView({ 
        behavior: "smooth" 
    });
});

// ===== 2. 导航链接平滑滚动 =====
let navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function(e) {
        e.preventDefault();  // 阻止默认跳转
        let targetId = this.getAttribute("href");
        document.querySelector(targetId).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// ===== 3. 滚动时给导航栏添加阴影 =====
window.addEventListener("scroll", function() {
    let nav = document.querySelector("nav");
    if (window.scrollY > 50) {
        nav.style.boxShadow = "0 2px 10px rgba(0,0,0,0.3)";
    } else {
        nav.style.boxShadow = "none";
    }
});

// ===== 控制台提示（可以删除） =====
console.log("JavaScript 已加载成功！");