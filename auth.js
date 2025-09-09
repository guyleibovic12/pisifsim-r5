document.getElementById('loginForm').onsubmit=async(e)=>{
 e.preventDefault();const form=new FormData(e.target);
 const res=await fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},
 body:JSON.stringify({username:form.get('username'),password:form.get('password')})});
 const j=await res.json();if(!res.ok) msg.textContent=j.error;else location='dashboard-student.html';};
async function logout(){await fetch('/api/logout',{method:'POST'});location='login.html';}