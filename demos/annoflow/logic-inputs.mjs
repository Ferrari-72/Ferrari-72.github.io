export default [
  {
    "fields": {
      "open": {
        "title": "基线允许替换",
        "locked": true,
        "options": {
          "1": {
            "title": "是",
            "set": {
              "open": "1"
            }
          },
          "0": {
            "title": "否",
            "set": {
              "open": "0"
            }
          },
          "?": {
            "title": "未知",
            "set": {
              "open": "?"
            }
          }
        }
      },
      "action": {
        "title": "出现获取或披露动作",
        "locked": false,
        "options": {
          "1": {
            "title": "是",
            "set": {
              "action": "1"
            }
          },
          "0": {
            "title": "否",
            "set": {
              "action": "0"
            }
          },
          "?": {
            "title": "未知",
            "set": {
              "action": "?"
            }
          }
        }
      },
      "object": {
        "title": "出现第三方",
        "locked": false,
        "options": {
          "1": {
            "title": "是",
            "set": {
              "object": "1"
            }
          },
          "0": {
            "title": "否",
            "set": {
              "object": "0"
            }
          },
          "?": {
            "title": "未知",
            "set": {
              "object": "?"
            }
          }
        }
      },
      "ordered": {
        "title": "方向匹配",
        "locked": false,
        "options": {
          "1": {
            "title": "是",
            "set": {
              "ordered": "1"
            }
          },
          "0": {
            "title": "否",
            "set": {
              "ordered": "0"
            }
          },
          "?": {
            "title": "未知",
            "set": {
              "ordered": "?"
            }
          }
        }
      },
      "eligible": {
        "title": "通过来源限定",
        "locked": false,
        "options": {
          "1": {
            "title": "是",
            "set": {
              "eligible": "1"
            }
          },
          "0": {
            "title": "否",
            "set": {
              "eligible": "0"
            }
          },
          "?": {
            "title": "未知",
            "set": {
              "eligible": "?"
            }
          }
        }
      },
      "same_segment": {
        "title": "同段出现",
        "locked": false,
        "options": {
          "1": {
            "title": "是",
            "set": {
              "same_segment": "1"
            }
          },
          "0": {
            "title": "否",
            "set": {
              "same_segment": "0"
            }
          },
          "?": {
            "title": "未知",
            "set": {
              "same_segment": "?"
            }
          }
        }
      }
    },
    "outputs": {
      "replace": 1
    },
    "samples": [
      {
        "id": "C1",
        "source": "C1",
        "facts": {
          "open": "1",
          "action": "1",
          "object": "1",
          "ordered": "1",
          "eligible": "1",
          "same_segment": "1"
        },
        "fallback": 2
      },
      {
        "id": "C2",
        "source": "C2",
        "facts": {
          "open": "1",
          "action": "1",
          "object": "1",
          "ordered": "0",
          "eligible": "0",
          "same_segment": "1"
        },
        "fallback": 2
      }
    ],
    "programs": {
      "bound": {
        "replace": {
          "and": [
            "open",
            {
              "and": [
                "ordered",
                "eligible"
              ]
            }
          ]
        }
      },
      "flat": {
        "replace": {
          "and": [
            "open",
            {
              "and": [
                "action",
                "object"
              ]
            }
          ]
        }
      },
      "simple": {
        "replace": {
          "and": [
            "open",
            "same_segment"
          ]
        }
      }
    },
    "version": "demo-v1-0"
  },
  {
    "fields": {
      "a0": {
        "title": "A · 未调整",
        "options": {
          "x": {
            "title": "未记录",
            "set": {
              "a0present": "0",
              "a0sig": "0",
              "a0null": "0",
              "a0pos": "0",
              "a0neg": "0"
            }
          },
          "+S": {
            "title": "显著增加",
            "set": {
              "a0present": "1",
              "a0sig": "1",
              "a0null": "0",
              "a0pos": "1",
              "a0neg": "0"
            }
          },
          "-S": {
            "title": "显著减少",
            "set": {
              "a0present": "1",
              "a0sig": "1",
              "a0null": "0",
              "a0pos": "0",
              "a0neg": "1"
            }
          },
          "?S": {
            "title": "显著但无方向",
            "set": {
              "a0present": "1",
              "a0sig": "1",
              "a0null": "0",
              "a0pos": "0",
              "a0neg": "0"
            }
          },
          "N": {
            "title": "不显著",
            "set": {
              "a0present": "1",
              "a0sig": "0",
              "a0null": "1",
              "a0pos": "0",
              "a0neg": "0"
            }
          },
          "other": {
            "title": "已记录但无可用检验",
            "set": {
              "a0present": "1",
              "a0sig": "0",
              "a0null": "0",
              "a0pos": "0",
              "a0neg": "0"
            }
          }
        }
      },
      "a1": {
        "title": "A · 调整",
        "options": {
          "x": {
            "title": "未记录",
            "set": {
              "a1present": "0",
              "a1sig": "0",
              "a1null": "0",
              "a1pos": "0",
              "a1neg": "0"
            }
          },
          "+S": {
            "title": "显著增加",
            "set": {
              "a1present": "1",
              "a1sig": "1",
              "a1null": "0",
              "a1pos": "1",
              "a1neg": "0"
            }
          },
          "-S": {
            "title": "显著减少",
            "set": {
              "a1present": "1",
              "a1sig": "1",
              "a1null": "0",
              "a1pos": "0",
              "a1neg": "1"
            }
          },
          "?S": {
            "title": "显著但无方向",
            "set": {
              "a1present": "1",
              "a1sig": "1",
              "a1null": "0",
              "a1pos": "0",
              "a1neg": "0"
            }
          },
          "N": {
            "title": "不显著",
            "set": {
              "a1present": "1",
              "a1sig": "0",
              "a1null": "1",
              "a1pos": "0",
              "a1neg": "0"
            }
          },
          "other": {
            "title": "已记录但无可用检验",
            "set": {
              "a1present": "1",
              "a1sig": "0",
              "a1null": "0",
              "a1pos": "0",
              "a1neg": "0"
            }
          }
        }
      },
      "b0": {
        "title": "B · 未调整",
        "options": {
          "x": {
            "title": "未记录",
            "set": {
              "b0present": "0",
              "b0sig": "0",
              "b0null": "0",
              "b0pos": "0",
              "b0neg": "0"
            }
          },
          "+S": {
            "title": "显著增加",
            "set": {
              "b0present": "1",
              "b0sig": "1",
              "b0null": "0",
              "b0pos": "1",
              "b0neg": "0"
            }
          },
          "-S": {
            "title": "显著减少",
            "set": {
              "b0present": "1",
              "b0sig": "1",
              "b0null": "0",
              "b0pos": "0",
              "b0neg": "1"
            }
          },
          "?S": {
            "title": "显著但无方向",
            "set": {
              "b0present": "1",
              "b0sig": "1",
              "b0null": "0",
              "b0pos": "0",
              "b0neg": "0"
            }
          },
          "N": {
            "title": "不显著",
            "set": {
              "b0present": "1",
              "b0sig": "0",
              "b0null": "1",
              "b0pos": "0",
              "b0neg": "0"
            }
          },
          "other": {
            "title": "已记录但无可用检验",
            "set": {
              "b0present": "1",
              "b0sig": "0",
              "b0null": "0",
              "b0pos": "0",
              "b0neg": "0"
            }
          }
        }
      },
      "b1": {
        "title": "B · 调整",
        "options": {
          "x": {
            "title": "未记录",
            "set": {
              "b1present": "0",
              "b1sig": "0",
              "b1null": "0",
              "b1pos": "0",
              "b1neg": "0"
            }
          },
          "+S": {
            "title": "显著增加",
            "set": {
              "b1present": "1",
              "b1sig": "1",
              "b1null": "0",
              "b1pos": "1",
              "b1neg": "0"
            }
          },
          "-S": {
            "title": "显著减少",
            "set": {
              "b1present": "1",
              "b1sig": "1",
              "b1null": "0",
              "b1pos": "0",
              "b1neg": "1"
            }
          },
          "?S": {
            "title": "显著但无方向",
            "set": {
              "b1present": "1",
              "b1sig": "1",
              "b1null": "0",
              "b1pos": "0",
              "b1neg": "0"
            }
          },
          "N": {
            "title": "不显著",
            "set": {
              "b1present": "1",
              "b1sig": "0",
              "b1null": "1",
              "b1pos": "0",
              "b1neg": "0"
            }
          },
          "other": {
            "title": "已记录但无可用检验",
            "set": {
              "b1present": "1",
              "b1sig": "0",
              "b1null": "0",
              "b1pos": "0",
              "b1neg": "0"
            }
          }
        }
      }
    },
    "outputs": {
      "neg": -1,
      "null": 0,
      "pos": 1
    },
    "samples": [
      {
        "id": "M1",
        "source": "M1",
        "facts": {
          "a0": "N",
          "a1": "+S",
          "b0": "N",
          "b1": "+S"
        },
        "fallback": 0
      },
      {
        "id": "M2",
        "source": "M2",
        "facts": {
          "a0": "-S",
          "a1": "x",
          "b0": "-S",
          "b1": "x"
        },
        "fallback": 0
      }
    ],
    "programs": {
      "bound": {
        "neg": {
          "and": [
            {
              "or": [
                {
                  "and": [
                    "a1present",
                    "b1present"
                  ]
                },
                {
                  "and": [
                    {
                      "not": "a1present"
                    },
                    {
                      "not": "b1present"
                    }
                  ]
                }
              ]
            },
            {
              "and": [
                {
                  "or": [
                    "a1neg",
                    {
                      "and": [
                        {
                          "not": "a1present"
                        },
                        "a0neg"
                      ]
                    }
                  ]
                },
                {
                  "or": [
                    "b1neg",
                    {
                      "and": [
                        {
                          "not": "b1present"
                        },
                        "b0neg"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        "null": {
          "and": [
            {
              "or": [
                {
                  "and": [
                    "a1present",
                    "b1present"
                  ]
                },
                {
                  "and": [
                    {
                      "not": "a1present"
                    },
                    {
                      "not": "b1present"
                    }
                  ]
                }
              ]
            },
            {
              "and": [
                {
                  "or": [
                    "a1null",
                    {
                      "and": [
                        {
                          "not": "a1present"
                        },
                        "a0null"
                      ]
                    }
                  ]
                },
                {
                  "or": [
                    "b1null",
                    {
                      "and": [
                        {
                          "not": "b1present"
                        },
                        "b0null"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        "pos": {
          "and": [
            {
              "or": [
                {
                  "and": [
                    "a1present",
                    "b1present"
                  ]
                },
                {
                  "and": [
                    {
                      "not": "a1present"
                    },
                    {
                      "not": "b1present"
                    }
                  ]
                }
              ]
            },
            {
              "and": [
                {
                  "or": [
                    "a1pos",
                    {
                      "and": [
                        {
                          "not": "a1present"
                        },
                        "a0pos"
                      ]
                    }
                  ]
                },
                {
                  "or": [
                    "b1pos",
                    {
                      "and": [
                        {
                          "not": "b1present"
                        },
                        "b0pos"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      },
      "flat": {
        "neg": {
          "and": [
            {
              "and": [
                {
                  "and": [
                    {
                      "or": [
                        "a0neg",
                        "a1neg"
                      ]
                    },
                    {
                      "not": {
                        "or": [
                          "a0pos",
                          "a1pos"
                        ]
                      }
                    }
                  ]
                },
                {
                  "not": {
                    "or": [
                      "a0null",
                      "a1null"
                    ]
                  }
                }
              ]
            },
            {
              "and": [
                {
                  "and": [
                    {
                      "or": [
                        "b0neg",
                        "b1neg"
                      ]
                    },
                    {
                      "not": {
                        "or": [
                          "b0pos",
                          "b1pos"
                        ]
                      }
                    }
                  ]
                },
                {
                  "not": {
                    "or": [
                      "b0null",
                      "b1null"
                    ]
                  }
                }
              ]
            }
          ]
        },
        "null": {
          "and": [
            {
              "and": [
                {
                  "or": [
                    "a0null",
                    "a1null"
                  ]
                },
                {
                  "not": {
                    "or": [
                      "a0sig",
                      "a1sig"
                    ]
                  }
                }
              ]
            },
            {
              "and": [
                {
                  "or": [
                    "b0null",
                    "b1null"
                  ]
                },
                {
                  "not": {
                    "or": [
                      "b0sig",
                      "b1sig"
                    ]
                  }
                }
              ]
            }
          ]
        },
        "pos": {
          "and": [
            {
              "and": [
                {
                  "and": [
                    {
                      "or": [
                        "a0pos",
                        "a1pos"
                      ]
                    },
                    {
                      "not": {
                        "or": [
                          "a0neg",
                          "a1neg"
                        ]
                      }
                    }
                  ]
                },
                {
                  "not": {
                    "or": [
                      "a0null",
                      "a1null"
                    ]
                  }
                }
              ]
            },
            {
              "and": [
                {
                  "and": [
                    {
                      "or": [
                        "b0pos",
                        "b1pos"
                      ]
                    },
                    {
                      "not": {
                        "or": [
                          "b0neg",
                          "b1neg"
                        ]
                      }
                    }
                  ]
                },
                {
                  "not": {
                    "or": [
                      "b0null",
                      "b1null"
                    ]
                  }
                }
              ]
            }
          ]
        }
      },
      "simple": {
        "neg": {
          "and": [
            {
              "and": [
                {
                  "or": [
                    "a0neg",
                    "a1neg"
                  ]
                },
                {
                  "not": {
                    "or": [
                      "a0pos",
                      "a1pos"
                    ]
                  }
                }
              ]
            },
            {
              "and": [
                {
                  "or": [
                    "b0neg",
                    "b1neg"
                  ]
                },
                {
                  "not": {
                    "or": [
                      "b0pos",
                      "b1pos"
                    ]
                  }
                }
              ]
            }
          ]
        },
        "null": {
          "and": [
            {
              "and": [
                {
                  "or": [
                    "a0null",
                    "a1null"
                  ]
                },
                {
                  "not": {
                    "or": [
                      "a0sig",
                      "a1sig"
                    ]
                  }
                }
              ]
            },
            {
              "and": [
                {
                  "or": [
                    "b0null",
                    "b1null"
                  ]
                },
                {
                  "not": {
                    "or": [
                      "b0sig",
                      "b1sig"
                    ]
                  }
                }
              ]
            }
          ]
        },
        "pos": {
          "and": [
            {
              "and": [
                {
                  "or": [
                    "a0pos",
                    "a1pos"
                  ]
                },
                {
                  "not": {
                    "or": [
                      "a0neg",
                      "a1neg"
                    ]
                  }
                }
              ]
            },
            {
              "and": [
                {
                  "or": [
                    "b0pos",
                    "b1pos"
                  ]
                },
                {
                  "not": {
                    "or": [
                      "b0neg",
                      "b1neg"
                    ]
                  }
                }
              ]
            }
          ]
        }
      }
    },
    "version": "demo-v1-1"
  }
]