const nodelist = document.querySelectorAll('#assetcont input, #assetcont select, #assetcont input[type="file"]');
const savebt = document.getElementById("savedetails");
const sempid = document.getElementById("alert");
const sasttag = document.getElementById("alert1");
const sastsn = document.getElementById("alert2");
const sl = document.getElementById("alert3");
const shf = document.getElementById("alert4");
const alrt = document.getElementById("alertmsg");
const menuitem1 = document.getElementById("menuitem");
const assetsmenuitem = document.getElementById("assetmenuitem");
const uploadfile = document.getElementById("uploadmultiple");
const addasset = document.getElementById("singleentry");
const updateasset = document.getElementById("updateasset");
const tdata = document.getElementById("tabledata");
const hf = document.getElementById("hdf");
const infile = document.getElementById("infile");
const urlstr = window.location.search ;
const urlparam = new URLSearchParams(urlstr);
const assttag = urlparam.get('id');
const username = document.getElementById("userdata");
username.innerHTML = `Welcome ${localStorage.getItem('name')}`;
const userrole = localStorage.getItem('role');
const menu1 = document.getElementById("addasset");
const menu3 = document.getElementById("Users");
const movestock = document.getElementById("movetostock");
movestock.style.display = "none";
if(userrole === 'user'){
    menu1?.style.setProperty('display','none');
    menu3?.style.setProperty('display','none');

}
if(userrole === 'admin'){
    menu3?.style.setProperty('display','none');
}
assets();	

uploadfile.addEventListener('click',()=>{
    window.location.href = "uploadmultiple.html";
    menuitem1?.style.setProperty('display','none');
});
addasset.addEventListener('click',()=>{
    window.location.href = "singleentry.html";
    menuitem1?.style.setProperty('display','none');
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
function generatehandover(){
    const sid =  nodelist[0].value;
    const sname =  nodelist[1].value;
    const dept = nodelist[2].value;
    const atag = nodelist[3].value;
    const aname = nodelist[4].value;
    const amodel = nodelist[5].value;
    const aserial = nodelist[6].value;
    const formatdate = new Date().toLocaleDateString('en-GB', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric'
                });
                const pdfTemplate = `
                    <div style="width: 180mm; max-width: 180mm; box-sizing: border-box; margin: 0 auto; font-family: Arial, sans-serif; color: #000;">
                        <div style="background-color: black; color: rgb(250, 186, 35); height: 75px; line-height: 75px; text-align: center; font-size: 28px; font-weight: bold;">
                            IT Asset Handover Form
                        </div>
                        
                        <div style="display: flex; justify-content: space-between; width: 95%; padding: 15px; font-size: 22px; font-weight: bold;">
                            <span>IT Department</span>
                            <span>Date : ${formatdate}</span>
                        </div>
                        <table style="margin-left: 15px; padding: 20px 0; border-bottom: 2px dotted black; width: 95%; border-collapse: collapse;">
                            <tr>
                                <td style="width: 130px; padding: 4px 0;">Staff ID</td>
                                <td style="width: 15px; padding: 4px 0;">:</td>
                                <td style="padding: 4px 0;"><strong>${sid}</strong></td>
                            </tr>
                            <tr>
                                <td style="width: 130px; padding: 4px 0;">Staff Name</td>
                                <td style="width: 15px; padding: 4px 0;">:</td>
                                <td style="padding: 4px 0;"><strong>${sname}</strong></td>
                            </tr>
                            <tr>
                                <td style="width: 130px; padding: 4px 0;">Department</td>
                                <td style="width: 15px; padding: 4px 0;">:</td>
                                <td style="padding: 4px 0;"><strong>${dept}</strong></td>
                            </tr>
                        </table>
                        <div style="position: absolute; top: 60%; left: 50%; transform: translate(-50% ,-50%) rotate(-30deg); font-size: 150px;font-weight: bold; color: rgba(0,0,0,0.12); white-space: nowrap; z-index: 0">
                            Boutiqaat
                        </div>
                        <div style="line-height: 1.5;">
                            <p style="margin: 20px;">This letter is signed in agreement by you, accepting the following terms and conditions before getting started with your laptop.</p>
                            <p style="margin: 20px;">1) You have been given <strong style="color: red;">${aname} ${amodel}</strong> with serial no. <strong style="color: red;">${aserial}</strong> and tag no. <strong style="color: red;">${atag}</strong> with its charger in an intact condition.</p>
                            <p style="margin: 20px;">2) This is the company property, and you possess no right of ownership whatsoever of the <strong style="color: red;">${aname} ${amodel}</strong>.</p>
                            <p style="margin: 20px;">3) You are requested not to load any personal software or save any such document on the <strong style="color: red;">${aname} ${amodel}</strong> which may alter the efficiency of the <strong style="color: red;">${aname} ${amodel}</strong> and hamper the day-to-day activities which are required to be carried out.</p>
                            <p style="margin: 20px;">4) In case of retirement from the company services or in case of resignation, we consider it to be your duty to hand over the <strong style="color: red;">${aname} ${amodel}</strong> back to the company in intact condition as when received.</p>
                            <p style="margin: 20px;">5) In the case of <strong style="color: red;">${aname} ${amodel}</strong> returned in damaged condition, you will be liable to make good the losses and pay the same at your expenses before being relieved from the services.</p>
                            <p style="margin: 20px;">6) During the course of your usage of the <strong style="color: red;">${aname} ${amodel}</strong>, it will be your responsibility to safeguard, and you shall be held entirely responsible for cases of damage or theft, in which case, you will have to bear the expenses in partial or full.</p>
                        </div>

                        <div style="margin: 60px 30px 30px 20px; padding: 10px; display: flex; justify-content: space-between; font-weight: bold;">
                            <span>Staff Signature</span>
                            <span>IT Staff Name & Signature</span>
                            <span>IT Manager</span>
                        </div>

                    </div>
                `;
                const options = {
                    margin: 15,
                    filename:`${sname} ${sid}.pdf`,
                    image: { type: 'jpeg', quality: 0.98},
                    html2canvas: { scale: 2},
                    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait'}
                };
                html2pdf().set(options).from(pdfTemplate).save();
}

let result = "" ;
const formdata = new FormData();
infile.addEventListener('change',()=>{
    if(infile.files && infile.files.length > 0)
        hf.textContent = infile.files[0].name;
    else
        hf.textContent = "Upload File";
});
async function assets() {
    let res = await fetch(`/inventory/${assttag}`)
	if(res.ok){
		movestock.style.display = "inline";
    result = await res.json();
    nodelist[0].value = result.employeeid;
    nodelist[1].value = result.employee_name;
    nodelist[2].value = result.employee_department;
    nodelist[3].value = result.assettag;
    nodelist[3].disabled = true;
    nodelist[4].value = result.asset_type;
    nodelist[5].value = result.asset_model;
    nodelist[6].value = result.assetserialnumber;
    nodelist[6].disabled = true;
    nodelist[7].value = result.os_info;
    nodelist[8].value = result.location;
    if(result.handover_form)
        hf.textContent = `${result.assettag}.pdf`;
	}
	else{
		
		const res = await fetch(`/stocklist/${assttag}`);
			result = await res.json();
				nodelist[0].value = "";
			    nodelist[1].value = "";
			    nodelist[2].value = "";
			    nodelist[3].value = result.assettag;
			    nodelist[3].disabled = true;
			    nodelist[4].value = "";
			    nodelist[5].value = result.assetmodel;
			    nodelist[6].value = result.assetserialnumber;
			    nodelist[6].disabled = true;
			    nodelist[7].value = "";
			    nodelist[8].value = result.location;
			    if(result.handover_form)
			        hf.textContent = `${result.assettag}.pdf`;
	}
}
function reset(){
    nodelist.forEach(ele =>{
        ele.value = "";
    });
    hf.innerHTML = "Upload File";
}

nodelist[0].addEventListener('focus',()=>{
    sempid.innerHTML = ""
});
nodelist[3].addEventListener('focus',()=>{
    sasttag.innerHTML = ""
});
nodelist[6].addEventListener('focus',()=>{
    sastsn.innerHTML = ""
});
nodelist[8].addEventListener('focus',()=>{
    sl.innerHTML = ""
});
nodelist[9].addEventListener('focus',()=>{
    shf.innerHTML = ""
});
function savedata(){
    if(nodelist[0].value == ""){
        sempid.style.display = "inline-block";
        sempid.innerHTML = "Please enter Employee ID";
    }
    else if(nodelist[3].value == ""){
        sasttag.style.display = "inline-block";
        sasttag.innerHTML = "Please enter Assettag";
    }
    else if(nodelist[6].value == ""){
        sastsn.style.display = "inline-block";
        sastsn.innerHTML = "Please enter Asset serialnumber";
    }
    else if(nodelist[8].value == ""){
        sl.style.display = "inline-block";
        sl.innerHTML = "Please enter location";
    }
    else if(hf.textContent === "" && nodelist[9].value == ""){
        sl.style.display = "inline-block";
        sl.innerHTML = "Please upload HandoverForm";
    }
    else{
    formdata.append("employee_id",nodelist[0].value);
    formdata.append("employee_name",nodelist[1].value);
    formdata.append("employee_department",nodelist[2].value);
    formdata.append("asset_tag",nodelist[3].value);
    formdata.append("asset_type",nodelist[4].value);
    formdata.append("asset_model",nodelist[5].value);
    formdata.append("asset_serialnumber",nodelist[6].value);
    formdata.append("os_info",nodelist[7].value);
    formdata.append("location",nodelist[8].value);
    if(hf.innerHTML == `${result.assettag}.pdf`){
        const rawdata = atob(result.handover_form);
        const bytenumbers = new Array(rawdata.length);
        for(i = 0; i < rawdata.length; i++){
            bytenumbers[i] = rawdata.charCodeAt(i);
        }
        const bytearray = new Uint8Array(bytenumbers);
        const newfile = new File([bytearray], "handoverform.pdf", { type: 'application/pdf'});
        formdata.append("handover_form", newfile);
    }
    else
        formdata.append("handover_form",infile.files[0]);
    updateassetdetails();
    }
}
reset();
async function updateassetdetails(){
    const stat = await fetch(`/updatedetails/${result.assettag}`,{
                                method: "PUT",
                                body: formdata
    });
    const statmsg = await stat.text();
    if(statmsg == "Details Updated"){
        showStatus(statmsg,"green");
    }
    else
        showStatus(statmsg, "red");
	
}
function movetostock(){
	window.location.href = `addassetedit.html?id=${result.assettag}` ;
}
function showStatus(message, color) {
    const rs = document.getElementById('result');
    if (rs) {
        rs.style.display = "block";  
        rs.style.color = color;
        rs.innerHTML = message;      
    }
    setTimeout(()=>{
        rs.style.display = "none";
        window.location.href = "manageassets.html";
    },2000);
}