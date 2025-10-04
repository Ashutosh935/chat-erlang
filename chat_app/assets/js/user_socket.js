import {Socket} from "phoenix"

let socket = new Socket("/socket", {params: {token: window.userToken}})
socket.connect()

let channel = socket.channel("room:lobby", {})

document.addEventListener("DOMContentLoaded", () => {
  let messagesContainer = document.querySelector("#messages")
  let messageInput = document.querySelector("#message-input")
  let usernameInput = document.querySelector("#username")
  let sendBtn = document.querySelector("#send-btn")
  let statusSpan = document.querySelector("#status")

  if (!messagesContainer || !messageInput || !usernameInput || !sendBtn || !statusSpan) {
    return
  }

  sendBtn.addEventListener("click", () => {
    let user = usernameInput.value.trim() || "Anonymous"
    let message = messageInput.value.trim()
    if (message !== "") {
      channel.push("new_msg", {body: message, user: user})
      messageInput.value = ""
    }
  })

  messageInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      sendBtn.click()
    }
  })

  channel.on("new_msg", payload => {
    let messageItem = document.createElement("div")
    messageItem.className = "mb-2"
    
    let chatDiv = document.createElement("div")
    chatDiv.className = "chat chat-start"
    
    let headerDiv = document.createElement("div")
    headerDiv.className = "chat-header"
    headerDiv.textContent = payload.user
    
    let timeSpan = document.createElement("time")
    timeSpan.className = "text-xs opacity-50 ml-2"
    timeSpan.textContent = new Date(payload.timestamp).toLocaleTimeString()
    headerDiv.appendChild(timeSpan)
    
    let bubbleDiv = document.createElement("div")
    bubbleDiv.className = "chat-bubble"
    bubbleDiv.textContent = payload.body
    
    chatDiv.appendChild(headerDiv)
    chatDiv.appendChild(bubbleDiv)
    messageItem.appendChild(chatDiv)
    
    messagesContainer.appendChild(messageItem)
    messagesContainer.scrollTop = messagesContainer.scrollHeight
  })

  channel.join()
    .receive("ok", resp => { 
      console.log("Joined successfully", resp)
      statusSpan.textContent = "Connected"
      statusSpan.className = "font-semibold text-success"
    })
    .receive("error", resp => { 
      console.log("Unable to join", resp)
      statusSpan.textContent = "Connection failed"
      statusSpan.className = "font-semibold text-error"
    })
})

export default socket
