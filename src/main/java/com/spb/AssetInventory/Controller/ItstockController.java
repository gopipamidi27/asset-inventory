package com.spb.AssetInventory.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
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
										 @RequestParam String assetmodel){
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
		itstockServices.save(itstock);
		return ResponseEntity.ok("Stock Details Saved");
		
	}
	

}
