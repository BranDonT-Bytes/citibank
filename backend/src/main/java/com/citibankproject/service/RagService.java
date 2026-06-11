package com.citibankproject.service;

import com.citibankproject.core.RagEngine;
import com.citibankproject.model.RagStatus;
import org.springframework.stereotype.Service;

@Service
public class RagService {

	private final RagEngine ragEngine;

	public RagService(RagEngine ragEngine) {
		this.ragEngine = ragEngine;
	}

	public RagStatus compute(int estimatedHours, int actualHours, boolean delayed) {
		return ragEngine.computeRagStatus(estimatedHours, actualHours, delayed);
	}
}

