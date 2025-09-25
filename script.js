var loginForm = document.querySelector('#loginForm')
var errorMsg = document.querySelector('#errorMsg')

errorMsg.style.display='none'

loginForm.addEventListener('submit',(event)=>{
    event.preventDefault()
    const formData = new FormData(loginForm)
    let username = formData.get('username')
    let password = formData.get('password')
    if(username ==='sakshiganeshkar21@gmail.com' && password==='Sakshi@2105'){
        errorMsg.style.display='block'
        errorMsg.innerHTML='Login successful !!'
        errorMsg.setAttribute('class','')
        errorMsg.classList.add('success')
    }
    else{
        errorMsg.style.display='block'
        errorMsg.innerHTML='Login Failed !!'
        errorMsg.setAttribute('class','')
        errorMsg.classList.add('error')
    }
})