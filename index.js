import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js"
import { getDatabase, ref, push, onValue, remove} from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js"

const appSettings = {
    databaseURL: "https://champions-20316-default-rtdb.europe-west1.firebasedatabase.app/"
}

const app = initializeApp(appSettings)
const database = getDatabase(app)
const endorsmentApp = ref(database, "champions")

const textAreaEl = document.getElementById("text-area")
const publishBtnEl = document.getElementById("publish-btn")
const ulTagEl = document.getElementById("ul-tag")
const inputFieldTo = document.getElementById("input-flied-to")
const inputFieldFrom = document.getElementById("input-flied-from")

publishBtnEl.addEventListener("click", function() {
    if(textAreaEl.value.trim() === "") {
        return "";
    }
    
let endorsmentData = {
    to: inputFieldTo.value.trim(),
    from: inputFieldFrom.value.trim(),
    message: textAreaEl.value.trim(),
    timestamp: new Date().toISOString()
}

push(endorsmentApp, endorsmentData);

cleartextArea();

clearInputFieldTo()

clearInputFieldFrom()
    
})

onValue(endorsmentApp, function(snapshot) {
    
    if (snapshot.exists()) {
        
        const databaseObject = Object.entries(snapshot.val())
        
        clearDuplicateListItems()

    for (let i = 0; i < databaseObject.length; i++) {
    
        let dataItems = databaseObject[i] 
        let dataItemsID = dataItems[0]
        let dataItemsValue = dataItems[1]
                
        appendListElementToUlTagEl(dataItems)
                        
        }  
    } else {
        ulTagEl.innerHTML = "No endorsments to read here!"
    }
})

function clearDuplicateListItems() {
    ulTagEl.innerHTML = ""
}

function cleartextArea() {
    textAreaEl.value = ""
}

function clearInputFieldTo() {
    inputFieldTo.value = ""
}

function clearInputFieldFrom() {
    inputFieldFrom.value = ""
}

function appendListElementToUlTagEl(listItems) {
        let listItemsID = listItems[0]
        let listItemsValue = listItems[1]
                
    let newEl = document.createElement("li")
    newEl.innerHTML =  `
        <div class="endorsment-header">
            <h5>To: ${listItemsValue.to || `Someone`}</h5>
        </div>
        <div class="endorsment-message">
            ${listItemsValue.message}
        </div>
        <div class="endorsment-footer">
            <h5>From: ${listItemsValue.from || `Anonymous`}</h5>
        </div>
    `
        ulTagEl.append(newEl)
    
    newEl.addEventListener("dblclick", function() {
        let locationOfItemsInDatabase = ref(database, `champions/${listItemsID}`)
        remove(locationOfItemsInDatabase)
        
    })
}
