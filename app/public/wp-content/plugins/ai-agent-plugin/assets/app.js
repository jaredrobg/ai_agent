const api = AI_AGENT_CONFIG.API_URL
let token = localStorage.getItem("jwt");

document.addEventListener("DOMContentLoaded", ()=>{
    const regBtn = document.getElementById("register_button");
    const loginBtn = document.getElementById("login_button");
    const askBtn = document.getElementById("ask_button");
    const authSection = document.getElementById("auth_section");
    const agentSection = document.getElementById("agent_section");
    
    const loginSection = document.getElementById("login_section");
    const registerSection = document.getElementById("register_section");
    const toggleButton = document.getElementById("toggle_button");
    
    let loginVisible = false;

    toggleButton.innerHTML='Already have an account? Login';

    loginSection.style.display="none";

    toggleButton.addEventListener("click", ()=>{
        if(!loginVisible){
            loginSection.style.display="flex";
            registerSection.style.display="none";
            loginVisible = !loginVisible;
            toggleButton.innerHTML='Dont have an account? Register';
        } else{
            loginSection.style.display="none";
            registerSection.style.display="flex";
            loginVisible = !loginVisible;
            toggleButton.innerHTML='Already have an account? Login';
        }
    })

    if(token){
        authSection.style.display = "none";
        agentSection.style.display = "flex";
    }


    regBtn.addEventListener("click", async()=>{
        const username = document.getElementById("reg_user").value;
        const password = document.getElementById("reg_pass").value;

        const res = await fetch(`${api}/register`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({username, password}),
        });

        alert(res.ok ? "User registered successfully!": "Error in registration"+ res.error);
        if(res.ok){
            loginSection.style.display="flex";
            registerSection.style.display="none";
            loginVisible = !loginVisible;
            toggleButton.style.display= "none";
        }
    });

    loginBtn.addEventListener("click", async () => {
        const username = document.getElementById("login_user").value;
        const password = document.getElementById("login_pass").value;

        const res = await fetch(`${api}/login`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({username, password}),
        });

        const data =  await res.json();
        if(data.token){
            localStorage.setItem("jwt", data.token);
            authSection.style.display = "none";
            agentSection.style.display = "flex";
        } else{
            alert("login failed");
        }
    });


    askBtn.addEventListener("click", async () => {
        const q = document.getElementById("question").value;
        console.log("Question: ", q);

        const res = await fetch(`${api}/ask`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("jwt")}`,
        },
        body: JSON.stringify({text: q}),
        });

        const data = await res.json();
        document.getElementById("response").textContent = data.summary || "No response";
    });
})