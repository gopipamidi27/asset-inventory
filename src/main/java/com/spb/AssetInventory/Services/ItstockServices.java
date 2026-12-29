package com.spb.AssetInventory.Services;

import java.util.List;
import java.util.Optional;

import com.spb.AssetInventory.Entity.Itstock;

public interface ItstockServices {
	public List<Itstock> findAll();
	public Optional<Itstock> findById(String id);
	public void save(Itstock itstock);
	public boolean existsByAssettagIgnoreCase(String id);
	public boolean existsByAssetserialnumberIgnoreCase(String assetserialnumber);
}
