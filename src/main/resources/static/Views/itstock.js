const itasset = document.getElementById("tbody");
let result = "";
viewstock();
async function viewstock(){
	const res = await fetch("/stocklist/");
	result = await res.json();
	resultdata(result);
}
function resultdata(result){
	itasset.innerHTML = "";
	result.forEach(element => {
		const row = document.createElement('tr');
		row.id = `row-${element.assettag}`;
		row.innerHTML=`<td>${element.assettag}</td>
					   <td>${element.assetserialnumber}</td>
					   <td>${element.assetmodel}</td>
					   <td>${element.location}</td>
					   <td>${element.assettype}</td>
					   <td><button id="edit" onclick = "editasset('${element.assettag}')">Edit</td>`;
		itasset.appendChild(row);
	});
}
function editasset(id){
	window.location.href = `addassetedit.html?id=${id}`;
}