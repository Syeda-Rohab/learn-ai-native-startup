// Recorded-fixture ModelClient used for offline demos and automated tests.
// Replaces ONLY the model call — the real agent loop and tool execute normally.
import { ILLUSTRATIVE_PRICING } from "./pricing.ts";
import type { ModelClient, ModelPricing, ModelResponse } from "./types.ts";

export interface RecordedFixture {
  model: string;
  pricing?: ModelPricing;
  responses: ModelResponse[];
}

export class FixtureModelClient implements ModelClient {
  readonly modelName: string;
  readonly pricing: ModelPricing;
  private readonly responses: ReadonlyArray<ModelResponse>;
  private index = 0;

  constructor(fixture: RecordedFixture) {
    this.modelName = fixture.model;
    this.pricing = fixture.pricing ?? ILLUSTRATIVE_PRICING;
    this.responses = fixture.responses;
  }

  async call(): Promise<ModelResponse> {
    if (this.responses.length === 0) {
      throw new Error("Fixture contains no recorded responses.");
    }
    const chosen =
      this.responses[Math.min(this.index, this.responses.length - 1)];
    this.index += 1;
    if (!chosen) {
      throw new Error("Unexpected empty fixture slot.");
    }
    return chosen;
  }
}
