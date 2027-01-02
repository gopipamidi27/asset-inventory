package com.spb.AssetInventory.Controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.spb.AssetInventory.Entity.Itstock;
import com.spb.AssetInventory.Services.ItstockServices;

@RestController
public class ItstockController {
	@Autowired
	public ItstockServices itstockServices;
	@PostMapping("/saveitstock/")
	public ResponseEntity<?> saveitstock(@RequestParam String assettag,
										 @RequestParam String assetserialnumber,
										 @RequestParam String assetmodel,
										 @RequestParam String location,
										 @RequestParam String assettype){
		if(itstockServices.existsByAssettagIgnoreCase(assettag)) {
			return ResponseEntity.ok("Assettag already registered");
		}
		if(itstockServices.existsByAssetserialnumberIgnoreCase(assetserialnumber)) {
			return ResponseEntity.ok("Serialnumber already added");
		}
		Itstock itstock = new Itstock();
		itstock.setAssettag(assettag);
		itstock.setAssetserialnumber(assetserialnumber);
		itstock.setAssetmodel(assetmodel);
		itstock.setLocation(location);
		itstock.setAssettype(assettype);
		itstockServices.save(itstock);
		return ResponseEntity.ok("Stock Details Saved");
		
	}
	@GetMapping("/stocklist/")
	public ResponseEntity<?> stocklist(){
		List<Itstock> itstocklist = itstockServices.findAll();
		return ResponseEntity.ok(itstocklist);
		
	}
	@GetMapping("/stocklist/{id}")
	public ResponseEntity<?> stocklistforID(@PathVariable String id){
		Itstock itstock = itstockServices.findById(id);
		if(itstock == null ) {
			return ResponseEntity.ok("No data found with given id ");
		}
		return ResponseEntity.ok(itstock);	
	}
	@PutMapping("/updatestock/")
	public ResponseEntity<?> updatedetails(@RequestParam String assettag,
			 @RequestParam String assetserialnumber,
			 @RequestParam String assetmodel,
			 @RequestParam String location,
			 @RequestParam String assettype){
		Itstock itstock = new Itstock();
		itstock.setAssettag(assettag);
		itstock.setAssetserialnumber(assetserialnumber);
		itstock.setAssetmodel(assetmodel);
		itstock.setLocation(location);
		itstock.setAssettype(assettype);
		itstockServices.save(itstock);
		return ResponseEntity.ok("Stock Details Updated");
	}
}
