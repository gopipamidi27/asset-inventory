package com.spb.AssetInventory.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.spb.AssetInventory.Entity.Itstock;
import com.spb.AssetInventory.Repository.ItstockRepository;
@Service
public class ItstockServicesImpl implements ItstockServices {
	@Autowired
	public ItstockRepository itstockRepository ;
	@Override
	public List<Itstock> findAll() {
		List<Itstock> itstocks= itstockRepository.findAll();
		return itstocks;
	}

	@Override
	public Itstock findById(String id) {
		Itstock itstock = itstockRepository.findById(id).get();
		return itstock;
	}

	@Override
	public void save(Itstock itstock) {
		itstockRepository.save(itstock);
		
	}

	@Override
	public boolean existsByAssettagIgnoreCase(String id) {
		// TODO Auto-generated method stub
		return itstockRepository.existsByAssettagIgnoreCase(id);
	}

	@Override
	public boolean existsByAssetserialnumberIgnoreCase(String assetserialnumber) {
		// TODO Auto-generated method stub
		return itstockRepository.existsByAssetserialnumberIgnoreCase(assetserialnumber);
	}

}
