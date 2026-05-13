const app = document.getElementById("app");

app.innerHTML = `
<button id="btnKLIK">Klik Saya </button>
`;

const button = document.getElementById("btnKLIK");

function handleClick() {
    alert("Function handleClick dipanggil");
}

button.addEventListener("click", () => {
    console.log("this");
});