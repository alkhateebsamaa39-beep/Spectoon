document.addEventListener("DOMContentLoaded", function (){
    console.log("Wealcom To SPACETOON World");
});

// مثال على Toast Notification
function showToast(message) {
    const Toast =document.createElement("div");
    Toast.textContent = message;
    Toast.style.position = "fixed";
    Toast.style.bottom = "20px";
    Toast.style.right = "20px";
    Toast.style.background = "#fd79a8";
    Toast.style.color = "#fff";
    Toast.style.padding = "10px 20px";
    Toast.style.borderRadius = "10px";
    Toast.style.zIndex = "9999";
    document.body.appendChild(Toast);
    setTimeout(() => Toast.remove(), 3000);
}