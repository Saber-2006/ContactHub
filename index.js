const btn = document.getElementById("choosePhotoBtn");
const fileInput = document.getElementById("photoInput");
btn.addEventListener("click", function () {
    fileInput.click(); 
});
fileInput.addEventListener("change", function () {
if (fileInput.files.length > 0) {
        console.log("Selected file:", fileInput.files[0]);
}
});
var contactName = document.getElementById("name");
var contactPhone = document.getElementById("Phone");
var contactemail = document.getElementById("email");
var contactAddress = document.getElementById("Address");
var contactGroup = document.getElementById("Group");
var contacts = JSON.parse(localStorage.getItem("contacts"))||[];
var contCont = document.getElementById('controw');
var type= document.querySelectorAll(".type");
var numberfave=0;
var numberEmergency=0;
var total= contacts.length;
display(contacts);
updatecount();
function addproduct() {
    var selectedType = "";
    type.forEach(t => {
        if (t.checked) selectedType = t.value;
    });

    var contat = {
        name: contactName.value,
        letter:  contactName.value.trim()[0] || "",
        phone: contactPhone.value,
        email: contactemail.value,
        Adress: contactAddress.value,
        group: contactGroup.value,
        type: selectedType,

    };

    contacts.push(contat);
    localStorage.setItem("contacts", JSON.stringify(contacts));

    display(contacts);
    clearInput();
}

function clearInput(){
    contactName.value="";
    contactPhone.value="";
    contactemail.value="";
    contactAddress.value="";
    contactGroup.value="";
}


function display(arr){    
    contCont.innerHTML = "";
    document.getElementById("favoretscontent").innerHTML = "";
    document.getElementById("emergn").innerHTML="";

    for (var i = 0; i < arr.length; i++) {
        

        contCont.innerHTML += 
         `
        <div class="contaccont col-5 me-5 contcol">
            <div class="d-flex gap-1">
                <div class="contactdiv d-flex justify-content-center align-items-center">
                    <p class="text-white fs-3 mt-3">${arr[i].letter}</p>
                </div>
                <div class="d-flex flex-column ">
                    <p class="mb-1">${arr[i].name}</p>
                    <div class="d-flex gap-2 text-center">
                        <div class="bg-primary contatno rounded-3 d-flex justify-content-center align-items-center p-2">
                            <i class="fa-solid fa-phone text-white "></i>
                        </div>
                        <p class="text-secondary ms-0">${arr[i].phone}</p>
                    </div>
                </div>
            </div>

            <div>
                <div class="d-flex gap-2 text-center">
                    <div class="contatno rounded-3 d-flex justify-content-center align-items-center p-2">
                        <i class="fa-solid fa-envelope" style="color: #5A37F8;"></i>
                    </div>
                    <p class="text-secondary ms-0">${arr[i].email}</p>
                </div>

                <div class="d-flex gap-2 text-center">
                    <div class="bg-success-subtle contatno rounded-3 d-flex justify-content-center align-items-center p-2">
                        <i class="fa-solid fa-location-dot text-success"></i>
                    </div>
                    <p class="text-secondary ms-0">${arr[i].Adress}</p>
                </div>

                <div class="d-flex gap-2 text-center">
                    <div class="bg-primary-subtle contactgroup rounded-3 d-flex justify-content-center align-items-center p-2">
                        <p class="text-primary mt-3">${arr[i].group}</p>
                    </div>
                </div>
            </div>

            <div class="d-flex contfot justify-content-between mt-2 w-100">
                <div class="d-flex gap-1 p-2">
                    <div class="bg-success-subtle contatno rounded-3 d-flex justify-content-center align-items-center p-3">
                        <i class="fa-solid fa-phone text-success fs-5"></i>
                    </div>
                    <div class="bg-main contatno rounded-3 d-flex justify-content-center align-items-center p-3">
                        <i class="fa-solid fa-envelope fs-5"></i>
                    </div>
                </div>

                <div class=" d-flex gap-2">
                    <dutton class="rounded-3 p-2 d-flex justify-content-center align-items-center mt-2">
                        <i class="fa-solid fa-star text-warning"></i>
                    </dutton>
                    <dutton class="rounded-3 p-2 d-flex justify-content-center align-items-center mt-2">
                        <i class="fa-solid fa-heart text-danger"></i>
                    </dutton>
                    <button class="bg-main rounded-3 border-0 mt-2" id="update" onclick="update(${i})">
                        <i class="fa-solid fa-pen text-white"></i>
                    </button>
                    <button class="bg-danger-subtle rounded-3 border-0 mt-2" onclick="delte(${i})">
                        <i class="fa-solid fa-trash text-danger"></i>
                    </button>
                </div>
            </div>
        </div>
        `
        ;

        if(arr[i].type == "Favorite"){
            document.getElementById("favoretscontent").innerHTML +=
             `
            <div class="favediv align-items-center">
                <div class="d-flex gap-2">
                    <div class="rounded-2 favecont bg-main text-center mt-2">
                        <p class="text-white">${arr[i].letter}</p>
                    </div>
                    <div class=" d-flex justify-content-between">
                        <div>
                            <p class="fs-6 fw-semibold m-0">${arr[i].name}</p>
                            <p class="fs-6 text-secondary m-0">${arr[i].phone}</p>
                        </div>
                    </div>
                </div>
                <div>
                    <div class="bg-success-subtle rounded-2 p-2 phone">
                        <i class="fa-solid fa-phone text-success fs-4"></i>
                    </div>
                </div>
            </div>
            `
            ;
        }
         if(arr[i].type == "Emergency"){
            document.getElementById("emergn").innerHTML+=
            `
              <div class="emdiv align-items-center">
                        <div class="d-flex gap-2">
                            <div class="rounded-2 favecont bg-danger text-center mt-2">
                                <p class="text-white">${arr[i].letter}</p>
                            </div>
                            <div class=" d-flex justify-content-between">
                               <div>
                                 <p class="fs-6 fw-semibold m-0">${arr[i].name}</p>
                                <p class="fs-6 text-secondary m-0">${arr[i].phone}</p>
                               </div>
                               <div>
                                <div class="bg-danger-subtle rounded-2 p-2 phone">
                                    <i class="fa-solid fa-phone text-danger fs-4"></i>
                                </div>
                               </div>
                            </div>
                        </div>
                        

                    </div>
            `;
        }
    }
    updatecount();

}
function delte(index){
    contacts.splice(index,1);
    localStorage.setItem("contacts",JSON.stringify(contacts));
    display(contacts);
}

function update(index){
    document.querySelector(".openbtn").click();
    contactName.value=contacts[index].name;
    contactPhone.value= contacts[index].phone;
    contactemail.value= contacts[index].email;
    contactAddress.value= contacts[index].Adress;
    contactGroup.value= contacts[index].value;
}
function updatecount(){
        for(var i=0; i<contacts.length;i++){
            if(contacts[i].type=="Favorite"){
                numberfave+=1;
            }
            if(contacts[i].type=="Emergency"){
                numberEmergency+=1;
            }
        }
    document.getElementById("total").innerHTML = contacts.length;
    document.getElementById("mg").innerHTML = numberEmergency;
    document.getElementById("fav").innerHTML = numberfave;
}
document.getElementById('search').oninput= function(e){
    var searchinput= e.target.value;
    var searchArr=[];
    for(var i=0; i<contacts.length; i++){
        if(contacts[i].name.includes(searchinput)){
            searchArr.push(contacts[i])
        }
    }
    display(searchArr);

}
// var inp= document.querySelectorAll(".inp")
// for(var i=0;i<inp.length;i++){
//     inp[i].document.addEventListener("input",function(e){
//         var inputId= e.target.id;
//         var inputval= e.target.value;
//         validation(inputId,inputval);
//     })
// }
// function validation(id,value){
//     var regex={
//         name:'/^ [A-Za-z]{3,10}$/',
//         Phone:'/^ [0-9]{11}$/',
//         Address:'/^[0-9A-Za-z ]$/',
//         email: '/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/'
//     }
//     if(regex[id].test(value)==true){

//     }
// }
