export default {
  "runs": [
    {
      "id": "demo-v1-0",
      "rows": [
        {
          "id": "C1",
          "source": "C1",
          "question": "接收方可从第三方取得类似信息。",
          "gold": 1
        },
        {
          "id": "C2",
          "source": "C2",
          "question": "接收方不得向第三方披露保密信息。另处没有涉及从第三方取得信息的规定。",
          "gold": 2
        }
      ],
      "labels": {
        "0": "矛盾",
        "1": "支持",
        "2": "未提及"
      }
    },
    {
      "id": "demo-v1-1",
      "rows": [
        {
          "id": "M1",
          "source": "M1",
          "question": "示例规定采用调整分析。常规分析未见显著差异，调整后显著增加。",
          "gold": 1
        },
        {
          "id": "M2",
          "source": "M2",
          "question": "两名读者都只找到常规分析，报告显著减少。",
          "gold": -1
        }
      ],
      "labels": {
        "-1": "显著减少",
        "0": "无显著差异",
        "1": "显著增加"
      }
    }
  ]
}