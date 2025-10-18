import "./styles.css";

function menuToggle() {
    const toggleButtons = document.querySelectorAll(".toggle-button");

    toggleButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const container = button.closest("div[class='container-div']")
            const menu = container.querySelector(".menu-div");
            
            if (menu.style.display === "flex") {
                menu.style.display = "none";
            }
            else {
                menu.style.display = "flex";
            }
        })
    })
}

menuToggle();