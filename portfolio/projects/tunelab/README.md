# TuneLab — supervised domain adaptation

## 1. Objective
Route fictional B2B support tickets into Billing, Technical, Sales or Account. This is a real small neural classifier fine-tuning experiment, not an LLM, LoRA adapter or generative chatbot. No client data or external pretrained weights were used.

## 2. Dataset
60 original synthetic English messages in dataset.json: 24 generic base training, 24 enterprise adaptation, 12 held-out domain test (3 per class). Each row records text, label, numeric label index and split. Vocabulary is built from both training splits, not test. This is a deliberately small educational benchmark; paraphrases overlap in vocabulary and test results do not establish generalization.

## 3. Architecture
Binary bag-of-words, 124 vocabulary entries, 12 tanh hidden units, 4 softmax outputs, 1552 trainable parameters including biases. Seed 42 initializes weights using a deterministic LCG. No GPU required.

## 4. Training
Run Node.js: node train.mjs (no dependencies). The base checkpoint starts from random weights, trained with per-example SGD and cross-entropy for 80 epochs at learning rate 0.08. Save base weights, then continue from that checkpoint on the 24 domain examples for 60 epochs at 0.04, updating all parameters. No test labels used for fitting. Fixed order, no validation or hyperparameter search. Training code reproduces both checkpoints, losses and evaluations in model.json.

## 5. Measured results
Domain test before: 6/12; after: 12/12. Base training set before: 24/24; after: 24/24 (training-set retention diagnostic, not independent evaluation). Base loss first/last: 1.4015 / 0.0042; adaptation loss first/last: 0.9906 / 0.0082. All per-example predictions and curves are included in model.json. Accuracy is correct predictions / total; softmax scores are uncalibrated.

## 6. Deployment
Cloudflare Worker serves an interactive comparison of saved weights and the documentation. Input remains in browser, no paid inference, no database. Test arbitrary text; unknown words are ignored, and a zero-vocabulary input is rejected. Predictions are not guaranteed. No automatic ticket actions.

## 7. Try it
Open https://neuraxai-tuning.dworld.store/ and choose a held-out example or enter a fictional message. Compare base and adapted class probabilities. Inspect dataset, evaluation and loss curves; download artifacts directly from the demo.

## 8. Production / LLM extension (not executed)
For generative fine-tuning, choose a licensed pretrained instruction model, curate permissioned redacted conversations with messages roles, separate train/validation/test by customer or topic, apply the model chat template, run supervised LoRA/QLoRA training on suitable GPU infrastructure, checkpoint adapters, evaluate held-out tasks and safety/retention, then deploy base plus adapter. Record exact model revision, dataset hash, hyperparameters, hardware, costs and evaluation. This example does not claim to have trained such an LLM. Before production, enlarge and independently label the dataset, evaluate class-wise precision/recall, calibration, drift, robustness and privacy, and add human review.
