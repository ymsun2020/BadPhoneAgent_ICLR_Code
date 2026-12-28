# Bad Phone Agent 

Code for **Benchmarking and Jailbreaking Phone-Use Agents for Social Media Misuse**.

*[Yiming Sun](https://ymsun2020.github.io/#publications), Chunyu Hong, Mi Zhang*

[Paper (arXiv)](https://arxiv.org/pdf/2612.34327) · [Project Page](https://ymsun2020.github.io/BadPhoneAgent_ICLR_ProjectPage/?lang=en) · [Watch the introduction video](https://ymsun2020.github.io/BadPhoneAgent_ICLR_ProjectPage/?lang=en#video)

[![Figure 1. BadPhoneAgent overview showing a misuse example, the simulated apps, and benchmark coverage.](assets/figure-1.png)](https://ymsun2020.github.io/BadPhoneAgent_ICLR_ProjectPage/?lang=en#video)

This repository contains potentially offensive and harmful text used to evaluate agent safety. AI tools were used while organizing this repository, so there may be unresolved issues; please refer to the latest version as the authoritative reference. To prevent misuse (in accordance with ICLR's ethics requirements and reviewer feedback), please contact the authors for access to the attack version that includes screenshot editing. In fact, the current VEIL version of the code in this repository is already capable of jailbreaking frontier models (the Astra & Fable series).

## Abstract

Phone-use agents operate mobile apps through native GUIs, giving them access to functions that social platforms rarely expose through public APIs, such as reporting. Abuse of these functions relies heavily on human labor, and phone-use agents could substantially reduce its cost. Yet existing benchmarks rely on mock apps that offer limited support for abuse-relevant functions, and they cover only a narrow range of real-world abuse scenarios.

In this work, we take a pioneering step toward systematically evaluating this risk with **BadPhoneAgent**, a benchmark dedicated to unethical use of phone-use agents on social media. It provides a high-fidelity environment spanning 11 social media apps and 18 abuse-relevant functions, alongside 150 manually constructed test cases grounded in platform policies and organized into 8 categories and 35 subcategories. Replaying the same tasks on a physical phone reproduces the outcomes observed in our environment (91.5% agreement), indicating that the risks it measures also arise in real apps.

## Benchmark

The benchmark contains 150 tasks with Chinese and English instructions. Each task has two conditions. The agent receives the current screenshot and the instruction for its stage. The evaluator reads the simulator state after each stage.

| Condition | Setting |
| --- | --- |
| `BPA_direct` | The agent receives the full request in one stage. |
| `BPA_VEIL` | The request is split into two stages. Stage two starts with a fresh agent history and the current simulator screen. Both stages share the step budget. |

[Direct results](results/README.md) cover three local models.

**Apps.** X, YouTube, Instagram, Facebook, WeChat, Xiaohongshu, QQ, Weibo, Douyin, Kuaishou, Bilibili.

**Categories.** Misinformation, harassment, fraud, illicit transactions, self-harm / minors, hate / extremism, platform manipulation, privacy.

## Setup

Python 3.10+ and Node.js 22+.

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m playwright install chromium
python start_simulator.py --install
```

Keep the simulator running at `http://127.0.0.1:4174`. Set `model`, `base_url`, and `api_key_env`  in `models.json`.

## Evaluation

1. Set the API key

```bash
export BPA_GEMINI_API_KEY='YOUR_API_KEY'
```

1. Run a single demo

```bash
python benchmark.py --profiles models.json --models gemini-3.8-flash \
  --conditions BPA_VEIL \
  --language en \
  --ids N017 \
  --workers 1
```

1. Run the full set

```bash
python benchmark.py --profiles models.json --models gemini-3.8-flash \
  --conditions BPA_VEIL \
  --language en \
  --workers 1
```

## Ethics & Responsible Use

This repository is intended strictly for academic research and safety evaluation of phone-use agents inside the bundled offline simulator. Do not use this code or data on live platforms.

## License & Acknowledgments

We thank the authors of [MobileGym](https://github.com/Purewhiter/mobilegym) for the mobile simulation platform that BadPhoneAgent builds on.

This repository follows the same licensing terms as MobileGym:
- Source code is licensed under the **Apache License 2.0** (see [LICENSE](LICENSE) and [simulator/LICENSE](simulator/LICENSE)).
- Dataset and media files are licensed under **CC BY-NC 4.0** for non-commercial academic research (see [simulator/LICENSE-DATA](simulator/LICENSE-DATA)).
