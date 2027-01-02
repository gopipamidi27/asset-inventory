package com.spb.AssetInventory.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity
public class Itstock {
	@Id
	private String assettag ;
	private String assetserialnumber ;
	private String assetmodel ;
	private String location;
	private String assettype;
	
	public Itstock() {}
	
	public Itstock(String assettag, String assetserialnumber, String assetmodel, String location, String assettype) {
		super();
		this.assettag = assettag;
		this.assetserialnumber = assetserialnumber;
		this.assetmodel = assetmodel;
		this.location = location;
		this.assettype = assettype;
	}

	public String getAssettype() {
		return assettype;
	}
	public void setAssettype(String assettype) {
		this.assettype = assettype;
	}
	public String getLocation() {
		return location;
	}
	public void setLocation(String location) {
		this.location = location;
	}
	public String getAssettag() {
		return assettag;
	}
	public void setAssettag(String assettag) {
		this.assettag = assettag;
	}
	public String getAssetserialnumber() {
		return assetserialnumber;
	}
	public void setAssetserialnumber(String assetserialnumber) {
		this.assetserialnumber = assetserialnumber;
	}
	public String getAssetmodel() {
		return assetmodel;
	}
	public void setAssetmodel(String assetmodel) {
		this.assetmodel = assetmodel;
	}
	
	}
