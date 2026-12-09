// 设置特殊显示日期
const MyBIrthday = "08-27";
const NachoNekoBirthday = "10-11";

// 获取今天日期
function getToday() {
    let date = new Date();

    let month = String(date.getMonth() + 1).padStart(2, "0");
    let day = String(date.getDate()).padStart(2, "0");

    return `${month}-${day}`;
}


// 打开弹窗
function openPopup() {
    document.getElementById("popupMask").style.display = "block";

    // 一打开就标记"已弹过"，这样即使不点关闭直接跳转页面，也不会再弹
    sessionStorage.setItem("popupShown", "true");
}


// 关闭弹窗
function closePopup() {
    document.getElementById("popupMask").style.display = "none";
}


// 页面加载
window.onload = function () {

    // 本次会话（同一个标签页）已经弹过，直接返回，不再重复弹出
    if (sessionStorage.getItem("popupShown")) {
        return;
    }

    let today = getToday();


    // 特定日期弹窗
    if (today === MyBIrthday) {

        // 可以换成特殊图片/文字
        document.querySelector(".popup-title").innerHTML = "";
        document.querySelector(".popup-text").innerHTML =
            "今天是我生日，我想听听那个😆";

        openPopup();
        return;
    } else if (today === NachoNekoBirthday) {

        // 可以换成特殊图片/文字
        document.querySelector(".popup-title").innerHTML = "";
        document.querySelector(".popup-text").innerHTML =
            "甘城猫猫生日快乐喵~";

        openPopup();
        return;
    }


    // 普通弹窗
    openPopup();

};
