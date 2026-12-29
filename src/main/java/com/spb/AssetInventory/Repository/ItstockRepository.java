package com.spb.AssetInventory.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.spb.AssetInventory.Entity.Itstock;

public interface ItstockRepository extends JpaRepository<Itstock, String>{
	boolean existsByAssettagIgnoreCase(String assettag);
	boolean existsByAssetserialnumberIgnoreCase(String assetserialnumber);

}
