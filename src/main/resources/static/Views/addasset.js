const username = document.getElementById("assetdata");
username.innerHTML = `Welcome ${localStorage.getItem('name')}`;
const menuitem1 = document.getElementById("menuitem");
const assetsmenuitem = document.getElementById("assetmenuitem");
const uploadfile = document.getElementById("uploadmultiple");
const addasset = document.getElementById("singleentry");
const updateasset = document.getElementById("updateasset");
const status = document.getElementById("status");
const items = document.querySelectorAll('#assetinformation input, #assetinformation select');
const url = window.location.search;
const urlparam = new URLSearchParams(url);
const sid = urlparam.get('id');
/*if(sid != null){
    edit(sid);
}
async function edit(sid){
	const stockdetails = await fetch(`/stocklist/${sid}`);
	const stockdata = await stockdetails.json();
	items[0].value = stockdata.assettag;
	items[1].value = stockdata.assetserialnumber;
	items[2].value = stockdata.assetmodel;
	items[3].value = stockdata.location;
}*/

const formdata = new FormData();
uploadfile.addEventListener('click',()=>{
    window.location.href = "uploadmultiple.html";
    menuitem1.style.display = "none";
});
addasset.addEventListener('click',()=>{
    window.location.href = "singleentry.html";
    menuitem1.style.display = "none";
});
function menuitemview(e){
    e.stopPropagation();
    if(menuitem1.style.display == "flex")
        menuitem1.style.display = "none";
    else{
        menuitem1.style.display = "flex";    
        assetsmenuitem.style.display = "none";
    }
}
function assetsmenu(e){
    e.stopPropagation();
    if(assetsmenuitem.style.display == "flex")
        assetsmenuitem.style.display = "none";
    else{
        assetsmenuitem.style.display = "flex";
        menuitem1.style.display = "none";
    }
}
window.addEventListener('click', ()=>{
    if(menuitem1.style.display == "flex")
        menuitem1.style.display = "none";
    if(assetsmenuitem.style.display == "flex")
        assetsmenuitem.style.display = "none";
});

async function saveasset(){
	if(items[0].value == ""){
		showstatusf("Please Enter Asset Tag","red");
	}
	else if(items[1].value == ""){
		showstatusf("Please Enter Asset SerialNumber","red");
	}
	else if(items[2].value == ""){
		showstatusf("Please Enter Asset Model","red");
	}	
	else if (items[3].value == ""){
		showstatusf("Please Enter Location","red");
	}
	else if(items[4].value == ""){
		showstatusf("PLease Enter Asset Type",red);
	}
	else {
    formdata.append("assettag",items[0].value);
    formdata.append("assetserialnumber",items[1].value);
    formdata.append("assetmodel",items[2].value);
	formdata.append("location",items[3].value);
	formdata.append("assettype",items[4].value);
    try{
    const res = await fetch(`/saveitstock/`,{
        method: "POST",
        body: formdata
    });
    const result = await res.text();
    if(result === "Stock Details Saved"){
        showstatus(result,"green");
    }
    else
        showstatus(result,"red");
}catch(error){
        status.innerHTML = "failed";
}
}
}
let statusf;
function showstatusf(res,color){
    clearTimeout(statusf);
	status.style.display = "block";
	status.style.color = color;
    status.innerHTML = res ;
    
	statusf = setTimeout(()=>{
        status.style.display = "none";
      
    },1000);
}
function showstatus(res,color){
    status.style.color = color;
    status.innerHTML = res ;
    setTimeout(()=>{
        status.style.display = "none";
        window.location.href = "itstock.html";
    },2000);
}
