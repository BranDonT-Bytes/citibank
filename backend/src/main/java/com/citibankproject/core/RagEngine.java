package com.citibankproject.core;

import org.springframework.stereotype.Component;
import com.citibankproject.model.RagStatus;

@Component
public class RagEngine {

	// Compute RAG status from metrics (progress, risk, deadlines)
	public RagStatus computeRagStatus(int estimatedHours, int actualHours, boolean delayed) {
		if (delayed || actualHours > estimatedHours * 1.25) {
			return RagStatus.RED;
		} else if (actualHours > estimatedHours * 0.9) {
			return RagStatus.AMBER;
		} else {
			return RagStatus.GREEN;
		}
	}
}

