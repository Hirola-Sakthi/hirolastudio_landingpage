// Shared section animation definitions.
window.siteInteractions = {
  events: {
    "estate-e-3": {
      id: "estate-e-3",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_OVER",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "estate-a",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "estate-e-4",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        selector: ":where(.site-estate) .estate-link-arrow",
        originalId:
          "6620fd612f3ccc07c7d80be2|8ea7a8c8-9005-bb24-158b-fe6b562d184f",
        appliesTo: "CLASS",
      },
      targets: [
        {
          selector: ":where(.site-estate) .estate-link-arrow",
          originalId:
            "6620fd612f3ccc07c7d80be2|8ea7a8c8-9005-bb24-158b-fe6b562d184f",
          appliesTo: "CLASS",
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1711521004191,
    },
    "estate-e-4": {
      id: "estate-e-4",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_OUT",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "estate-a-2",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "estate-e-3",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        selector: ":where(.site-estate) .estate-link-arrow",
        originalId:
          "6620fd612f3ccc07c7d80be2|8ea7a8c8-9005-bb24-158b-fe6b562d184f",
        appliesTo: "CLASS",
      },
      targets: [
        {
          selector: ":where(.site-estate) .estate-link-arrow",
          originalId:
            "6620fd612f3ccc07c7d80be2|8ea7a8c8-9005-bb24-158b-fe6b562d184f",
          appliesTo: "CLASS",
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1711521004191,
    },
    "estate-e-5": {
      id: "estate-e-5",
      name: "",
      animationType: "preset",
      eventTypeId: "NAVBAR_OPEN",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "estate-a-3",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "estate-e-6",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "686717ce-b6a3-417e-7d47-63c73bf8c9b4",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "686717ce-b6a3-417e-7d47-63c73bf8c9b4",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1715051674258,
    },
    "estate-e-6": {
      id: "estate-e-6",
      name: "",
      animationType: "preset",
      eventTypeId: "NAVBAR_CLOSE",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "estate-a-4",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "estate-e-5",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "686717ce-b6a3-417e-7d47-63c73bf8c9b4",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "686717ce-b6a3-417e-7d47-63c73bf8c9b4",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1715051674258,
    },
    "estate-e-61": {
      id: "estate-e-61",
      name: "",
      animationType: "custom",
      eventTypeId: "PAGE_START",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "estate-a-6",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "estate-e-62",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "663972c47095c2b1a187ac70",
        appliesTo: "PAGE",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70",
          appliesTo: "PAGE",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1715148906237,
    },
    "estate-e-63": {
      id: "estate-e-63",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "SLIDE_EFFECT",
        instant: false,
        config: {
          actionListId: "estate-slideInBottom",
          autoStopEventId: "estate-e-64",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "663972c47095c2b1a187ac70|399d7df8-8764-3a3d-9f12-c6b17edc091b",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|399d7df8-8764-3a3d-9f12-c6b17edc091b",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 0,
        scrollOffsetUnit: "%",
        delay: 1600,
        direction: "BOTTOM",
        effectIn: true,
      },
      createdOn: 1715149113846,
    },
    "estate-e-65": {
      id: "estate-e-65",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "SLIDE_EFFECT",
        instant: false,
        config: {
          actionListId: "estate-slideInBottom",
          autoStopEventId: "estate-e-66",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "663972c47095c2b1a187ac70|a5083e0b-fb37-950a-a3eb-2ac44bddfcdb",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|a5083e0b-fb37-950a-a3eb-2ac44bddfcdb",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 0,
        scrollOffsetUnit: "%",
        delay: 1700,
        direction: "BOTTOM",
        effectIn: true,
      },
      createdOn: 1715149145061,
    },
    "estate-e-67": {
      id: "estate-e-67",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "SLIDE_EFFECT",
        instant: false,
        config: {
          actionListId: "estate-slideInBottom",
          autoStopEventId: "estate-e-68",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "663972c47095c2b1a187ac70|f7bb64b3-cf82-e6c5-2e73-8dab87008542",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|f7bb64b3-cf82-e6c5-2e73-8dab87008542",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 0,
        scrollOffsetUnit: "%",
        delay: 1900,
        direction: "BOTTOM",
        effectIn: true,
      },
      createdOn: 1715149168681,
    },
    "estate-e-69": {
      id: "estate-e-69",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "FADE_EFFECT",
        instant: false,
        config: {
          actionListId: "estate-fadeIn",
          autoStopEventId: "estate-e-70",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "663972c47095c2b1a187ac70|38e9d3e0-457a-56be-9eb2-11df8b578099",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|38e9d3e0-457a-56be-9eb2-11df8b578099",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 0,
        scrollOffsetUnit: "%",
        delay: 2200,
        direction: null,
        effectIn: true,
      },
      createdOn: 1715149178216,
    },
    "estate-e-71": {
      id: "estate-e-71",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "SLIDE_EFFECT",
        instant: false,
        config: {
          actionListId: "estate-slideInBottom",
          autoStopEventId: "estate-e-72",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|ac8ecee1-00d4-0d49-661b-19669db7f9b5",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|ac8ecee1-00d4-0d49-661b-19669db7f9b5",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: 0,
        direction: "BOTTOM",
        effectIn: true,
      },
      createdOn: 1715149488691,
    },
    "estate-e-73": {
      id: "estate-e-73",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "SLIDE_EFFECT",
        instant: false,
        config: {
          actionListId: "estate-slideInBottom",
          autoStopEventId: "estate-e-74",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|ac8ecee1-00d4-0d49-661b-19669db7f9b7",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|ac8ecee1-00d4-0d49-661b-19669db7f9b7",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: 150,
        direction: "BOTTOM",
        effectIn: true,
      },
      createdOn: 1715149488691,
    },
    "estate-e-81": {
      id: "estate-e-81",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_OVER",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "estate-a",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "estate-e-82",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|0d323bc9-69a8-2b36-9f9a-050bc6dc0e3b",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|0d323bc9-69a8-2b36-9f9a-050bc6dc0e3b",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1715152093727,
    },
    "estate-e-82": {
      id: "estate-e-82",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_OUT",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "estate-a-2",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "estate-e-148",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|0d323bc9-69a8-2b36-9f9a-050bc6dc0e3b",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|0d323bc9-69a8-2b36-9f9a-050bc6dc0e3b",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1715152093727,
    },
    "estate-e-83": {
      id: "estate-e-83",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_OVER",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "estate-a",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "estate-e-84",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|9568195b-9c3b-1d02-8ca2-9a0d9bf93b79",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|9568195b-9c3b-1d02-8ca2-9a0d9bf93b79",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1715152107708,
    },
    "estate-e-84": {
      id: "estate-e-84",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_OUT",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "estate-a-2",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "estate-e-83",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|9568195b-9c3b-1d02-8ca2-9a0d9bf93b79",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|9568195b-9c3b-1d02-8ca2-9a0d9bf93b79",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1715152107708,
    },
    "estate-e-85": {
      id: "estate-e-85",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "SLIDE_EFFECT",
        instant: false,
        config: {
          actionListId: "estate-slideInBottom",
          autoStopEventId: "estate-e-86",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "c6fb9ac5-3eda-894b-8dc6-d02261e57978",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "c6fb9ac5-3eda-894b-8dc6-d02261e57978",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: 0,
        direction: "BOTTOM",
        effectIn: true,
      },
      createdOn: 1703674080896,
    },
    "estate-e-87": {
      id: "estate-e-87",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "SLIDE_EFFECT",
        instant: false,
        config: {
          actionListId: "estate-slideInBottom",
          autoStopEventId: "estate-e-88",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        selector: ":where(.site-estate) .estate-tile-value-sticky",
        originalId: "c6fb9ac5-3eda-894b-8dc6-d02261e57989",
        appliesTo: "CLASS",
      },
      targets: [
        {
          selector: ":where(.site-estate) .estate-tile-value-sticky",
          originalId: "c6fb9ac5-3eda-894b-8dc6-d02261e57989",
          appliesTo: "CLASS",
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 24,
        scrollOffsetUnit: "%",
        delay: 0,
        direction: "BOTTOM",
        effectIn: true,
      },
      createdOn: 1703910508793,
    },
    "estate-e-89": {
      id: "estate-e-89",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_OVER",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "estate-a",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "estate-e-90",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|69f3b209-e0b0-45bd-ad50-2cf743fe0302",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|69f3b209-e0b0-45bd-ad50-2cf743fe0302",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1715156427081,
    },
    "estate-e-90": {
      id: "estate-e-90",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_OUT",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "estate-a-2",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "estate-e-89",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|69f3b209-e0b0-45bd-ad50-2cf743fe0302",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|69f3b209-e0b0-45bd-ad50-2cf743fe0302",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1715156427081,
    },
    "estate-e-91": {
      id: "estate-e-91",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_OVER",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "estate-a-7",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "estate-e-92",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        selector: ":where(.site-estate) .estate-tile-blog-thirds",
        originalId:
          "663972c47095c2b1a187ac70|ca0939d4-b590-6190-c5f7-f1aa0a927f05",
        appliesTo: "CLASS",
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|ca0939d4-b590-6190-c5f7-f1aa0a927f05",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1715156481702,
    },
    "estate-e-92": {
      id: "estate-e-92",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_OUT",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "estate-a-8",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "estate-e-91",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        selector: ":where(.site-estate) .estate-tile-blog-thirds",
        originalId:
          "663972c47095c2b1a187ac70|ca0939d4-b590-6190-c5f7-f1aa0a927f05",
        appliesTo: "CLASS",
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|ca0939d4-b590-6190-c5f7-f1aa0a927f05",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1715156481703,
    },
    "estate-e-93": {
      id: "estate-e-93",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: {
          actionListId: "estate-a-9",
          affectedElements: {},
          duration: 0,
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|ae4d0e8a-9280-8a55-d676-7ac0a3581589",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|ae4d0e8a-9280-8a55-d676-7ac0a3581589",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-9-p",
          smoothing: 90,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1715156621656,
    },
    "estate-e-256": {
      id: "estate-e-256",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "FADE_EFFECT",
        instant: false,
        config: {
          actionListId: "estate-fadeIn",
          autoStopEventId: "estate-e-257",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|4706efcb-f0dd-21d3-1c2e-f8858186c0bf",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|4706efcb-f0dd-21d3-1c2e-f8858186c0bf",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: 0,
        direction: null,
        effectIn: true,
      },
      createdOn: 1715314580199,
    },
    "estate-e-258": {
      id: "estate-e-258",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "SLIDE_EFFECT",
        instant: false,
        config: {
          actionListId: "estate-slideInBottom",
          autoStopEventId: "estate-e-259",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|ce9b692b-e82c-ccd0-d212-f6fc61ae3a8d",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|ce9b692b-e82c-ccd0-d212-f6fc61ae3a8d",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: 0,
        direction: "BOTTOM",
        effectIn: true,
      },
      createdOn: 1715314585857,
    },
    "estate-e-260": {
      id: "estate-e-260",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "FLIP_EFFECT",
        instant: false,
        config: {
          actionListId: "estate-flipInLeft",
          autoStopEventId: "estate-e-261",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|694d3578-3b09-fa47-f1bf-7ab9fdda70dc",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|694d3578-3b09-fa47-f1bf-7ab9fdda70dc",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: 0,
        direction: "LEFT",
        effectIn: true,
      },
      createdOn: 1715314605718,
    },
    "estate-e-262": {
      id: "estate-e-262",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "FLIP_EFFECT",
        instant: false,
        config: {
          actionListId: "estate-flipInLeft",
          autoStopEventId: "estate-e-263",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|694d3578-3b09-fa47-f1bf-7ab9fdda70dd",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|694d3578-3b09-fa47-f1bf-7ab9fdda70dd",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: 100,
        direction: "LEFT",
        effectIn: true,
      },
      createdOn: 1715314614055,
    },
    "estate-e-264": {
      id: "estate-e-264",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "FLIP_EFFECT",
        instant: false,
        config: {
          actionListId: "estate-flipInLeft",
          autoStopEventId: "estate-e-265",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|694d3578-3b09-fa47-f1bf-7ab9fdda70de",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|694d3578-3b09-fa47-f1bf-7ab9fdda70de",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: 300,
        direction: "LEFT",
        effectIn: true,
      },
      createdOn: 1715314619980,
    },
    "estate-e-266": {
      id: "estate-e-266",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "SLIDE_EFFECT",
        instant: false,
        config: {
          actionListId: "estate-slideInBottom",
          autoStopEventId: "estate-e-267",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|aba63857-ed70-ce51-923c-3ff1d6f933dc",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|aba63857-ed70-ce51-923c-3ff1d6f933dc",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: 0,
        direction: "BOTTOM",
        effectIn: true,
      },
      createdOn: 1715314627253,
    },
    "estate-e-268": {
      id: "estate-e-268",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "FADE_EFFECT",
        instant: false,
        config: {
          actionListId: "estate-fadeIn",
          autoStopEventId: "estate-e-269",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|808f09e0-d078-66f2-2759-fd22d3ad4b8e",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|808f09e0-d078-66f2-2759-fd22d3ad4b8e",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: 0,
        direction: null,
        effectIn: true,
      },
      createdOn: 1715314634514,
    },
    "estate-e-270": {
      id: "estate-e-270",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "SLIDE_EFFECT",
        instant: false,
        config: {
          actionListId: "estate-slideInBottom",
          autoStopEventId: "estate-e-271",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|a9afa30a-ec2e-66c5-bb07-adf01294c3aa",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|a9afa30a-ec2e-66c5-bb07-adf01294c3aa",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: 0,
        direction: "BOTTOM",
        effectIn: true,
      },
      createdOn: 1715314639808,
    },
    "estate-e-272": {
      id: "estate-e-272",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "SLIDE_EFFECT",
        instant: false,
        config: {
          actionListId: "estate-slideInBottom",
          autoStopEventId: "estate-e-273",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|d45b3bda-8fde-8595-f7a1-6ed2d751e953",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|d45b3bda-8fde-8595-f7a1-6ed2d751e953",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: 0,
        direction: "BOTTOM",
        effectIn: true,
      },
      createdOn: 1715314646459,
    },
    "estate-e-274": {
      id: "estate-e-274",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "SLIDE_EFFECT",
        instant: false,
        config: {
          actionListId: "estate-slideInBottom",
          autoStopEventId: "estate-e-275",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|9568195b-9c3b-1d02-8ca2-9a0d9bf93b70",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|9568195b-9c3b-1d02-8ca2-9a0d9bf93b70",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: 150,
        direction: "BOTTOM",
        effectIn: true,
      },
      createdOn: 1715314654015,
    },
    "estate-e-276": {
      id: "estate-e-276",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "FADE_EFFECT",
        instant: false,
        config: {
          actionListId: "estate-fadeIn",
          autoStopEventId: "estate-e-277",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|4cd24584-3e43-6f41-4ae2-1f4ca4ee61ba",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|4cd24584-3e43-6f41-4ae2-1f4ca4ee61ba",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: 200,
        direction: null,
        effectIn: true,
      },
      createdOn: 1715314669410,
    },
    "estate-e-278": {
      id: "estate-e-278",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "FADE_EFFECT",
        instant: false,
        config: {
          actionListId: "estate-fadeIn",
          autoStopEventId: "estate-e-279",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|2e2d0865-325e-a7c9-fbac-20c0fa0cdb3b",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|2e2d0865-325e-a7c9-fbac-20c0fa0cdb3b",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: 0,
        direction: null,
        effectIn: true,
      },
      createdOn: 1715314683136,
    },
    "estate-e-280": {
      id: "estate-e-280",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "SLIDE_EFFECT",
        instant: false,
        config: {
          actionListId: "estate-slideInBottom",
          autoStopEventId: "estate-e-281",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|f412dbf8-4287-d6a5-60fa-8bfcd77ed5d3",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|f412dbf8-4287-d6a5-60fa-8bfcd77ed5d3",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: 0,
        direction: "BOTTOM",
        effectIn: true,
      },
      createdOn: 1715314689346,
    },
    "estate-e-448": {
      id: "estate-e-448",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "FADE_EFFECT",
        instant: false,
        config: {
          actionListId: "estate-fadeIn",
          autoStopEventId: "estate-e-449",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "663972c47095c2b1a187ac70|3704ce06-b186-7021-20d6-6c349236caa8",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|3704ce06-b186-7021-20d6-6c349236caa8",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 0,
        scrollOffsetUnit: "%",
        delay: 1400,
        direction: null,
        effectIn: true,
      },
      createdOn: 1715340382720,
    },
    "architecture-e-3": {
      id: "architecture-e-3",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "architecture-a-2",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "architecture-e-4",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|7e17f479-3bd6-c178-780d-3725bfef0dab",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|7e17f479-3bd6-c178-780d-3725bfef0dab",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 0,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1711463535863,
    },
    "architecture-e-7": {
      id: "architecture-e-7",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: {
          actionListId: "architecture-a-67",
          affectedElements: {},
          duration: 0,
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|7e17f479-3bd6-c178-780d-3725bfef0dd3",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|7e17f479-3bd6-c178-780d-3725bfef0dd3",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-67-p",
          smoothing: 90,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1711465744410,
    },
    "architecture-e-8": {
      id: "architecture-e-8",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: {
          actionListId: "architecture-a-4",
          affectedElements: {},
          duration: 0,
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|77ba4189-9354-9c75-d741-07db4cb4dd10",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|77ba4189-9354-9c75-d741-07db4cb4dd10",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-4-p",
          smoothing: 90,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1712927819876,
    },
    "architecture-e-9": {
      id: "architecture-e-9",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: {
          actionListId: "architecture-a-5",
          affectedElements: {},
          duration: 0,
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|07973b52-83f4-ac80-9c16-603863035a06",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|07973b52-83f4-ac80-9c16-603863035a06",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-5-p",
          smoothing: 90,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1704838746884,
    },
    "architecture-e-10": {
      id: "architecture-e-10",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: {
          actionListId: "architecture-a-6",
          affectedElements: {},
          duration: 0,
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|ab89f9d3-7572-afc0-7d07-7293568d4172",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|ab89f9d3-7572-afc0-7d07-7293568d4172",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-6-p",
          smoothing: 90,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1714392233342,
    },
    "architecture-e-11": {
      id: "architecture-e-11",
      name: "",
      animationType: "custom",
      eventTypeId: "PAGE_START",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "architecture-a-7",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "architecture-e-12",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70",
        appliesTo: "PAGE",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70",
          appliesTo: "PAGE",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: true,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1714392506052,
    },
    "architecture-e-13": {
      id: "architecture-e-13",
      name: "",
      animationType: "custom",
      eventTypeId: "PAGE_START",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "architecture-a-8",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "architecture-e-14",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70",
        appliesTo: "PAGE",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70",
          appliesTo: "PAGE",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: true,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1714395098980,
    },
    "architecture-e-15": {
      id: "architecture-e-15",
      name: "",
      animationType: "custom",
      eventTypeId: "PAGE_START",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "architecture-a-9",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "architecture-e-16",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70",
        appliesTo: "PAGE",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70",
          appliesTo: "PAGE",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: true,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1714474973466,
    },
    "architecture-e-103": {
      id: "architecture-e-103",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "architecture-a-40",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "architecture-e-104",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        selector: ":where(.site-architecture) .arch-heading-mask",
        originalId:
          "6619026feeab58d31aa3c0b5|9b2f9512-9676-a034-d860-4169d55fe797",
        appliesTo: "CLASS",
      },
      targets: [
        {
          selector: ":where(.site-architecture) .arch-heading-mask",
          originalId:
            "6619026feeab58d31aa3c0b5|9b2f9512-9676-a034-d860-4169d55fe797",
          appliesTo: "CLASS",
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 20,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1716367314660,
    },
    "architecture-e-203": {
      id: "architecture-e-203",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_OVER",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "architecture-a-53",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "architecture-e-204",
        },
      },
      mediaQueries: ["main"],
      target: {
        selector: ":where(.site-architecture) .arch-button-circle-lottie",
        originalId:
          "6619026feeab58d31aa3c0b5|d41dd208-75a6-cbdb-bbd6-5dda34468874",
        appliesTo: "CLASS",
      },
      targets: [
        {
          selector: ":where(.site-architecture) .arch-button-circle-lottie",
          originalId:
            "6619026feeab58d31aa3c0b5|d41dd208-75a6-cbdb-bbd6-5dda34468874",
          appliesTo: "CLASS",
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1716461342020,
    },
    "architecture-e-204": {
      id: "architecture-e-204",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_OUT",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "architecture-a-54",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "architecture-e-203",
        },
      },
      mediaQueries: ["main"],
      target: {
        selector: ":where(.site-architecture) .arch-button-circle-lottie",
        originalId:
          "6619026feeab58d31aa3c0b5|d41dd208-75a6-cbdb-bbd6-5dda34468874",
        appliesTo: "CLASS",
      },
      targets: [
        {
          selector: ":where(.site-architecture) .arch-button-circle-lottie",
          originalId:
            "6619026feeab58d31aa3c0b5|d41dd208-75a6-cbdb-bbd6-5dda34468874",
          appliesTo: "CLASS",
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1716461342022,
    },
    "architecture-e-205": {
      id: "architecture-e-205",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_OVER",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "architecture-a-55",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "architecture-e-206",
        },
      },
      mediaQueries: ["main"],
      target: {
        selector: ":where(.site-architecture) .arch-circle-button",
        originalId:
          "6619026feeab58d31aa3c0b5|2bee7c0f-ad5c-bc24-b513-795c8ed042e7",
        appliesTo: "CLASS",
      },
      targets: [
        {
          selector: ":where(.site-architecture) .arch-circle-button",
          originalId:
            "6619026feeab58d31aa3c0b5|2bee7c0f-ad5c-bc24-b513-795c8ed042e7",
          appliesTo: "CLASS",
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1716462598032,
    },
    "architecture-e-206": {
      id: "architecture-e-206",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_OUT",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "architecture-a-56",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "architecture-e-205",
        },
      },
      mediaQueries: ["main"],
      target: {
        selector: ":where(.site-architecture) .arch-circle-button",
        originalId:
          "6619026feeab58d31aa3c0b5|2bee7c0f-ad5c-bc24-b513-795c8ed042e7",
        appliesTo: "CLASS",
      },
      targets: [
        {
          selector: ":where(.site-architecture) .arch-circle-button",
          originalId:
            "6619026feeab58d31aa3c0b5|2bee7c0f-ad5c-bc24-b513-795c8ed042e7",
          appliesTo: "CLASS",
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1716462598034,
    },
    "villa-e-3": {
      id: "villa-e-3",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: {
          actionListId: "villa-a-2",
          affectedElements: {},
          duration: 0,
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|b14a3ed8-6b92-d19c-27e4-acc4ef0c923e",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|b14a3ed8-6b92-d19c-27e4-acc4ef0c923e",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-2-p",
          smoothing: 70,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: true,
          endOffsetValue: 20,
        },
      ],
      createdOn: 1718183040240,
    },
    "villa-e-4": {
      id: "villa-e-4",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: {
          actionListId: "villa-a-3",
          affectedElements: {},
          duration: 0,
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|4a8ef4d5-3f38-859d-978f-33096353e3dd",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|4a8ef4d5-3f38-859d-978f-33096353e3dd",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-3-p",
          smoothing: 80,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: true,
          endOffsetValue: 20,
        },
      ],
      createdOn: 1718183144347,
    },
    "villa-e-5": {
      id: "villa-e-5",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: {
          actionListId: "villa-a-4",
          affectedElements: {},
          duration: 0,
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "663972c47095c2b1a187ac70|cff00eed-4935-ab86-3642-20ae8851061e",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|cff00eed-4935-ab86-3642-20ae8851061e",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-4-p",
          smoothing: 80,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 20,
          startsExiting: false,
          addEndOffset: true,
          endOffsetValue: 15,
        },
      ],
      createdOn: 1683804452635,
    },
    "villa-e-49": {
      id: "villa-e-49",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "SLIDE_EFFECT",
        instant: false,
        config: {
          actionListId: "villa-slideInBottom",
          autoStopEventId: "villa-e-50",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "663972c47095c2b1a187ac70|b14a3ed8-6b92-d19c-27e4-acc4ef0c923e",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "663972c47095c2b1a187ac70|b14a3ed8-6b92-d19c-27e4-acc4ef0c923e",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: 0,
        direction: "BOTTOM",
        effectIn: true,
      },
      createdOn: 1718324918621,
    },
  },
  actionLists: {
    "estate-a": {
      id: "estate-a",
      title: "Hover / Link Arrow",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-n",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".estate-icon-arrow-link",
                  selectorGuids: ["975639f7-6997-8b6a-80ef-5e27e425b6d8"],
                },
                xValue: 0,
                xUnit: "px",
                yUnit: "PX",
                zUnit: "PX",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-n-2",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 300,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".estate-icon-arrow-link",
                  selectorGuids: ["975639f7-6997-8b6a-80ef-5e27e425b6d8"],
                },
                xValue: 6,
                xUnit: "px",
                yUnit: "PX",
                zUnit: "PX",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1711410265067,
    },
    "estate-a-2": {
      id: "estate-a-2",
      title: "Hover Out / Link Arrow",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-2-n",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 300,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".estate-icon-arrow-link",
                  selectorGuids: ["975639f7-6997-8b6a-80ef-5e27e425b6d8"],
                },
                xValue: 0,
                xUnit: "px",
                yUnit: "PX",
                zUnit: "PX",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1711410265067,
    },
    "estate-a-3": {
      id: "estate-a-3",
      title: "Nav Opens 2",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-3-n",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".estate-line-menu.estate-second-line",
                  selectorGuids: [
                    "e6bb54b4-1d86-907f-56cc-bc847c1644b6",
                    "e6bb54b4-1d86-907f-56cc-bc847c1644ca",
                  ],
                },
                widthValue: 20,
                widthUnit: "px",
                heightUnit: "PX",
                locked: false,
              },
            },
            {
              id: "a-3-n-2",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".estate-line-menu.estate-first-line",
                  selectorGuids: [
                    "e6bb54b4-1d86-907f-56cc-bc847c1644b6",
                    "e6bb54b4-1d86-907f-56cc-bc847c1644cb",
                  ],
                },
                widthValue: 30,
                widthUnit: "px",
                heightUnit: "PX",
                locked: false,
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-3-n-3",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 400,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".estate-line-menu.estate-first-line",
                  selectorGuids: [
                    "e6bb54b4-1d86-907f-56cc-bc847c1644b6",
                    "e6bb54b4-1d86-907f-56cc-bc847c1644cb",
                  ],
                },
                widthValue: 20,
                widthUnit: "px",
                heightUnit: "PX",
                locked: false,
              },
            },
            {
              id: "a-3-n-4",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 400,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".estate-line-menu.estate-second-line",
                  selectorGuids: [
                    "e6bb54b4-1d86-907f-56cc-bc847c1644b6",
                    "e6bb54b4-1d86-907f-56cc-bc847c1644ca",
                  ],
                },
                widthValue: 30,
                widthUnit: "px",
                heightUnit: "PX",
                locked: false,
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1691283686640,
    },
    "estate-a-4": {
      id: "estate-a-4",
      title: "Nav Closes 3",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-4-n",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 300,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".estate-line-menu.estate-second-line",
                  selectorGuids: [
                    "e6bb54b4-1d86-907f-56cc-bc847c1644b6",
                    "e6bb54b4-1d86-907f-56cc-bc847c1644ca",
                  ],
                },
                widthValue: 20,
                widthUnit: "px",
                heightUnit: "PX",
                locked: false,
              },
            },
            {
              id: "a-4-n-2",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 300,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".estate-line-menu.estate-first-line",
                  selectorGuids: [
                    "e6bb54b4-1d86-907f-56cc-bc847c1644b6",
                    "e6bb54b4-1d86-907f-56cc-bc847c1644cb",
                  ],
                },
                widthValue: 30,
                widthUnit: "px",
                heightUnit: "PX",
                locked: false,
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1691283686640,
    },
    "estate-a-6": {
      id: "estate-a-6",
      title: "Load / Home B",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-6-n",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  selector: ":where(.site-estate) .estate-layout-images-home-b",
                  selectorGuids: ["814ae2d6-5554-b77d-af5e-eb1fca0d7fa9"],
                },
                yValue: -520,
                xUnit: "PX",
                yUnit: "px",
                zUnit: "PX",
              },
            },
            {
              id: "a-6-n-4",
              actionTypeId: "TRANSFORM_SCALE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  selector:
                    ":where(.site-estate) .estate-image-home-b-hero.estate-center-image",
                  selectorGuids: [
                    "81ff825f-492b-a5a1-f5a4-2299fd10c2fb",
                    "a3a6e81f-7dad-b588-7998-a338769c8f56",
                  ],
                },
                xValue: 1.1,
                yValue: 1.1,
                locked: true,
              },
            },
            {
              id: "a-6-n-3",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  selector:
                    ":where(.site-estate) .estate-image-home-b-hero.estate-right-image",
                  selectorGuids: [
                    "81ff825f-492b-a5a1-f5a4-2299fd10c2fb",
                    "8472d75d-3180-c402-471a-b96667abdad3",
                  ],
                },
                xValue: -12,
                xUnit: "vw",
                yUnit: "PX",
                zUnit: "PX",
              },
            },
            {
              id: "a-6-n-2",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  selector:
                    ":where(.site-estate) .estate-image-home-b-hero.estate-left-image",
                  selectorGuids: [
                    "81ff825f-492b-a5a1-f5a4-2299fd10c2fb",
                    "62deabd1-76e3-fef2-ec8d-3697cab37825",
                  ],
                },
                xValue: 12,
                xUnit: "vw",
                yUnit: "PX",
                zUnit: "PX",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-6-n-7",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 400,
                easing: "inOutQuad",
                duration: 1200,
                target: {
                  selector:
                    ":where(.site-estate) .estate-image-home-b-hero.estate-left-image",
                  selectorGuids: [
                    "81ff825f-492b-a5a1-f5a4-2299fd10c2fb",
                    "62deabd1-76e3-fef2-ec8d-3697cab37825",
                  ],
                },
                xValue: 0,
                xUnit: "vw",
                yUnit: "PX",
                zUnit: "PX",
              },
            },
            {
              id: "a-6-n-6",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 400,
                easing: "inOutQuad",
                duration: 1200,
                target: {
                  selector:
                    ":where(.site-estate) .estate-image-home-b-hero.estate-right-image",
                  selectorGuids: [
                    "81ff825f-492b-a5a1-f5a4-2299fd10c2fb",
                    "8472d75d-3180-c402-471a-b96667abdad3",
                  ],
                },
                xValue: 0,
                xUnit: "vw",
                yUnit: "PX",
                zUnit: "PX",
              },
            },
            {
              id: "a-6-n-8",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 800,
                easing: "inOutQuad",
                duration: 1200,
                target: {
                  selector: ":where(.site-estate) .estate-layout-images-home-b",
                  selectorGuids: ["814ae2d6-5554-b77d-af5e-eb1fca0d7fa9"],
                },
                xValue: null,
                yValue: 0,
                xUnit: "px",
                yUnit: "px",
                zUnit: "PX",
              },
            },
            {
              id: "a-6-n-5",
              actionTypeId: "TRANSFORM_SCALE",
              config: {
                delay: 800,
                easing: "inOutQuad",
                duration: 1200,
                target: {
                  selector:
                    ":where(.site-estate) .estate-image-home-b-hero.estate-center-image",
                  selectorGuids: [
                    "81ff825f-492b-a5a1-f5a4-2299fd10c2fb",
                    "a3a6e81f-7dad-b588-7998-a338769c8f56",
                  ],
                },
                xValue: 1,
                yValue: 1,
                locked: true,
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1715148925222,
    },
    "estate-slideInBottom": {
      id: "estate-slideInBottom",
      useFirstGroupAsInitialState: true,
      actionItemGroups: [
        {
          actionItems: [
            {
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                duration: 0,
                target: {
                  id: "N/A",
                  appliesTo: "TRIGGER_ELEMENT",
                  useEventTarget: true,
                },
                value: 0,
              },
            },
          ],
        },
        {
          actionItems: [
            {
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                duration: 0,
                target: {
                  id: "N/A",
                  appliesTo: "TRIGGER_ELEMENT",
                  useEventTarget: true,
                },
                xValue: 0,
                yValue: 100,
                xUnit: "PX",
                yUnit: "PX",
                zUnit: "PX",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "outQuart",
                duration: 1000,
                target: {
                  id: "N/A",
                  appliesTo: "TRIGGER_ELEMENT",
                  useEventTarget: true,
                },
                xValue: 0,
                yValue: 0,
                xUnit: "PX",
                yUnit: "PX",
                zUnit: "PX",
              },
            },
            {
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "outQuart",
                duration: 1000,
                target: {
                  id: "N/A",
                  appliesTo: "TRIGGER_ELEMENT",
                  useEventTarget: true,
                },
                value: 1,
              },
            },
          ],
        },
      ],
    },
    "estate-fadeIn": {
      id: "estate-fadeIn",
      useFirstGroupAsInitialState: true,
      actionItemGroups: [
        {
          actionItems: [
            {
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                duration: 0,
                target: {
                  id: "N/A",
                  appliesTo: "TRIGGER_ELEMENT",
                  useEventTarget: true,
                },
                value: 0,
              },
            },
          ],
        },
        {
          actionItems: [
            {
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "outQuart",
                duration: 1000,
                target: {
                  id: "N/A",
                  appliesTo: "TRIGGER_ELEMENT",
                  useEventTarget: true,
                },
                value: 1,
              },
            },
          ],
        },
      ],
    },
    "estate-a-7": {
      id: "estate-a-7",
      title: "Hover / Blog TIle",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-7-n",
              actionTypeId: "TRANSFORM_SCALE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".estate-image-blog-thirds",
                  selectorGuids: ["a8384b0a-9bf4-6da4-3cb5-f7acee77e437"],
                },
                xValue: 1,
                yValue: 1,
                locked: true,
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-7-n-2",
              actionTypeId: "TRANSFORM_SCALE",
              config: {
                delay: 0,
                easing: "outCubic",
                duration: 1000,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".estate-image-blog-thirds",
                  selectorGuids: ["a8384b0a-9bf4-6da4-3cb5-f7acee77e437"],
                },
                xValue: 1.2,
                yValue: 1.2,
                locked: true,
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1715156484357,
    },
    "estate-a-8": {
      id: "estate-a-8",
      title: "Hover Out / Blog TIle",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-8-n",
              actionTypeId: "TRANSFORM_SCALE",
              config: {
                delay: 0,
                easing: "outQuad",
                duration: 300,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".estate-image-blog-thirds",
                  selectorGuids: ["a8384b0a-9bf4-6da4-3cb5-f7acee77e437"],
                },
                xValue: 1,
                yValue: 1,
                locked: true,
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1715156484357,
    },
    "estate-a-9": {
      id: "estate-a-9",
      title: "Scroll Big Featured Property",
      continuousParameterGroups: [
        {
          id: "a-9-p",
          type: "SCROLL_PROGRESS",
          parameterLabel: "Scroll",
          continuousActionGroups: [
            {
              keyframe: 0,
              actionItems: [
                {
                  id: "a-9-n",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".estate-image-featured-property",
                      selectorGuids: ["a81904fe-195e-2c3d-ed2e-1879f49ecc5a"],
                    },
                    yValue: -20,
                    xUnit: "PX",
                    yUnit: "%",
                    zUnit: "PX",
                  },
                },
              ],
            },
            {
              keyframe: 100,
              actionItems: [
                {
                  id: "a-9-n-2",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".estate-image-featured-property",
                      selectorGuids: ["a81904fe-195e-2c3d-ed2e-1879f49ecc5a"],
                    },
                    yValue: 0,
                    xUnit: "PX",
                    yUnit: "%",
                    zUnit: "PX",
                  },
                },
              ],
            },
          ],
        },
      ],
      createdOn: 1715156624581,
    },
    "estate-flipInLeft": {
      id: "estate-flipInLeft",
      useFirstGroupAsInitialState: true,
      actionItemGroups: [
        {
          actionItems: [
            {
              actionTypeId: "STYLE_OPACITY",
              config: {
                duration: 0,
                delay: 0,
                target: {
                  id: "N/A",
                  appliesTo: "TRIGGER_ELEMENT",
                  useEventTarget: true,
                },
                value: 0,
              },
            },
          ],
        },
        {
          actionItems: [
            {
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                duration: 0,
                target: {
                  id: "N/A",
                  appliesTo: "TRIGGER_ELEMENT",
                  useEventTarget: true,
                },
                xValue: 0,
                yValue: -90,
                zValue: 0,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "DEG",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "outQuart",
                duration: 1000,
                target: {
                  id: "N/A",
                  appliesTo: "TRIGGER_ELEMENT",
                  useEventTarget: true,
                },
                xValue: 0,
                yValue: 0,
                zValue: 0,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "DEG",
              },
            },
            {
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "outQuart",
                duration: 1000,
                target: {
                  id: "N/A",
                  appliesTo: "TRIGGER_ELEMENT",
                  useEventTarget: true,
                },
                value: 1,
              },
            },
          ],
        },
      ],
    },
    "architecture-a-2": {
      id: "architecture-a-2",
      title: "[Home] Hero Intro",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-2-n",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image-wrapper.arch-variant-1",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103938",
                    "a5735b5b-f19e-ce03-677e-67d74b103947",
                  ],
                },
                widthValue: 0,
                heightValue: 0,
                widthUnit: "%",
                heightUnit: "%",
                locked: false,
              },
            },
            {
              id: "a-2-n-2",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-heading.arch-variant-2",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103933",
                    "a5735b5b-f19e-ce03-677e-67d74b10394d",
                  ],
                },
                yValue: 140,
                xUnit: "PX",
                yUnit: "%",
                zUnit: "PX",
              },
            },
            {
              id: "a-2-n-3",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-heading.arch-variant-1",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103933",
                    "a5735b5b-f19e-ce03-677e-67d74b10394e",
                  ],
                },
                yValue: 120,
                xUnit: "PX",
                yUnit: "%",
                zUnit: "PX",
              },
            },
            {
              id: "a-2-n-4",
              actionTypeId: "TRANSFORM_SCALE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image.arch-variant-6",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103936",
                    "a5735b5b-f19e-ce03-677e-67d74b103941",
                  ],
                },
                xValue: 1.1,
                yValue: 1.1,
                locked: true,
              },
            },
            {
              id: "a-2-n-5",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image-wrapper.arch-variant-6",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103938",
                    "a5735b5b-f19e-ce03-677e-67d74b103940",
                  ],
                },
                widthValue: 0,
                heightValue: 0,
                widthUnit: "%",
                heightUnit: "%",
                locked: false,
              },
            },
            {
              id: "a-2-n-6",
              actionTypeId: "TRANSFORM_SCALE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image.arch-variant-5",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103936",
                    "a5735b5b-f19e-ce03-677e-67d74b103948",
                  ],
                },
                xValue: 1.1,
                yValue: 1.1,
                locked: true,
              },
            },
            {
              id: "a-2-n-7",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image-wrapper.arch-variant-5",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103938",
                    "a5735b5b-f19e-ce03-677e-67d74b10393e",
                  ],
                },
                widthValue: 0,
                heightValue: 0,
                widthUnit: "%",
                heightUnit: "%",
                locked: false,
              },
            },
            {
              id: "a-2-n-8",
              actionTypeId: "TRANSFORM_SCALE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image.arch-variant-4",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103936",
                    "a5735b5b-f19e-ce03-677e-67d74b10394a",
                  ],
                },
                xValue: 1.1,
                yValue: 1.1,
                locked: true,
              },
            },
            {
              id: "a-2-n-9",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image-wrapper.arch-variant-4",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103938",
                    "a5735b5b-f19e-ce03-677e-67d74b10394c",
                  ],
                },
                widthValue: 0,
                heightValue: 0,
                widthUnit: "%",
                heightUnit: "%",
                locked: false,
              },
            },
            {
              id: "a-2-n-10",
              actionTypeId: "TRANSFORM_SCALE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image.arch-variant-3",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103936",
                    "a5735b5b-f19e-ce03-677e-67d74b10393f",
                  ],
                },
                xValue: 1.1,
                yValue: 1.1,
                locked: true,
              },
            },
            {
              id: "a-2-n-11",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image-wrapper.arch-variant-3",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103938",
                    "a5735b5b-f19e-ce03-677e-67d74b103945",
                  ],
                },
                widthValue: 0,
                heightValue: 0,
                widthUnit: "%",
                heightUnit: "%",
                locked: false,
              },
            },
            {
              id: "a-2-n-12",
              actionTypeId: "TRANSFORM_SCALE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image.arch-variant-1",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103936",
                    "a5735b5b-f19e-ce03-677e-67d74b103950",
                  ],
                },
                xValue: 1.1,
                yValue: 1.1,
                locked: true,
              },
            },
            {
              id: "a-2-n-13",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image-wrapper.arch-variant-2",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103938",
                    "a5735b5b-f19e-ce03-677e-67d74b103951",
                  ],
                },
                widthValue: 0,
                heightValue: 0,
                widthUnit: "%",
                heightUnit: "%",
                locked: false,
              },
            },
            {
              id: "a-2-n-14",
              actionTypeId: "TRANSFORM_SCALE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image.arch-variant-2",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103936",
                    "a5735b5b-f19e-ce03-677e-67d74b103944",
                  ],
                },
                xValue: 1.1,
                yValue: 1.1,
                locked: true,
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-2-n-15",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "outQuart",
                duration: 1000,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image-wrapper.arch-variant-1",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103938",
                    "a5735b5b-f19e-ce03-677e-67d74b103947",
                  ],
                },
                widthValue: 100,
                heightValue: 100,
                widthUnit: "%",
                heightUnit: "%",
                locked: false,
              },
            },
            {
              id: "a-2-n-16",
              actionTypeId: "TRANSFORM_SCALE",
              config: {
                delay: 0,
                easing: "outQuart",
                duration: 1000,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image.arch-variant-1",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103936",
                    "a5735b5b-f19e-ce03-677e-67d74b103950",
                  ],
                },
                xValue: 1,
                yValue: 1,
                locked: true,
              },
            },
            {
              id: "a-2-n-17",
              actionTypeId: "TRANSFORM_SCALE",
              config: {
                delay: 300,
                easing: "outQuart",
                duration: 1000,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image.arch-variant-2",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103936",
                    "a5735b5b-f19e-ce03-677e-67d74b103944",
                  ],
                },
                xValue: 1,
                yValue: 1,
                locked: true,
              },
            },
            {
              id: "a-2-n-18",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 300,
                easing: "outQuart",
                duration: 1000,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image-wrapper.arch-variant-2",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103938",
                    "a5735b5b-f19e-ce03-677e-67d74b103951",
                  ],
                },
                widthValue: 100,
                heightValue: 100,
                widthUnit: "%",
                heightUnit: "%",
                locked: false,
              },
            },
            {
              id: "a-2-n-19",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 700,
                easing: "outQuart",
                duration: 1000,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image-wrapper.arch-variant-3",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103938",
                    "a5735b5b-f19e-ce03-677e-67d74b103945",
                  ],
                },
                widthValue: 100,
                heightValue: 100,
                widthUnit: "%",
                heightUnit: "%",
                locked: false,
              },
            },
            {
              id: "a-2-n-20",
              actionTypeId: "TRANSFORM_SCALE",
              config: {
                delay: 700,
                easing: "outQuart",
                duration: 1000,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image.arch-variant-3",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103936",
                    "a5735b5b-f19e-ce03-677e-67d74b10393f",
                  ],
                },
                xValue: 1,
                yValue: 1,
                locked: true,
              },
            },
            {
              id: "a-2-n-21",
              actionTypeId: "TRANSFORM_SCALE",
              config: {
                delay: 1000,
                easing: "outQuart",
                duration: 1000,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image.arch-variant-4",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103936",
                    "a5735b5b-f19e-ce03-677e-67d74b10394a",
                  ],
                },
                xValue: 1,
                yValue: 1,
                locked: true,
              },
            },
            {
              id: "a-2-n-22",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 1000,
                easing: "outQuart",
                duration: 1000,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image-wrapper.arch-variant-4",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103938",
                    "a5735b5b-f19e-ce03-677e-67d74b10394c",
                  ],
                },
                widthValue: 100,
                heightValue: 100,
                widthUnit: "%",
                heightUnit: "%",
                locked: false,
              },
            },
            {
              id: "a-2-n-23",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 1200,
                easing: "outQuart",
                duration: 1000,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image-wrapper.arch-variant-5",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103938",
                    "a5735b5b-f19e-ce03-677e-67d74b10393e",
                  ],
                },
                widthValue: 100,
                heightValue: 100,
                widthUnit: "%",
                heightUnit: "%",
                locked: false,
              },
            },
            {
              id: "a-2-n-24",
              actionTypeId: "TRANSFORM_SCALE",
              config: {
                delay: 1200,
                easing: "outQuart",
                duration: 1000,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image.arch-variant-5",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103936",
                    "a5735b5b-f19e-ce03-677e-67d74b103948",
                  ],
                },
                xValue: 1,
                yValue: 1,
                locked: true,
              },
            },
            {
              id: "a-2-n-25",
              actionTypeId: "TRANSFORM_SCALE",
              config: {
                delay: 1500,
                easing: "outQuart",
                duration: 1000,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image.arch-variant-6",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103936",
                    "a5735b5b-f19e-ce03-677e-67d74b103941",
                  ],
                },
                xValue: 1,
                yValue: 1,
                locked: true,
              },
            },
            {
              id: "a-2-n-26",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 1500,
                easing: "outQuart",
                duration: 1000,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-image-wrapper.arch-variant-6",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103938",
                    "a5735b5b-f19e-ce03-677e-67d74b103940",
                  ],
                },
                widthValue: 100,
                heightValue: 100,
                widthUnit: "%",
                heightUnit: "%",
                locked: false,
              },
            },
            {
              id: "a-2-n-27",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 1800,
                easing: "outQuart",
                duration: 800,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-heading.arch-variant-1",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103933",
                    "a5735b5b-f19e-ce03-677e-67d74b10394e",
                  ],
                },
                yValue: 0,
                xUnit: "PX",
                yUnit: "%",
                zUnit: "PX",
              },
            },
            {
              id: "a-2-n-28",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 2000,
                easing: "outQuart",
                duration: 800,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-hero-heading.arch-variant-2",
                  selectorGuids: [
                    "a5735b5b-f19e-ce03-677e-67d74b103933",
                    "a5735b5b-f19e-ce03-677e-67d74b10394d",
                  ],
                },
                yValue: 0,
                xUnit: "PX",
                yUnit: "%",
                zUnit: "PX",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1711457733596,
    },
    "architecture-a-67": {
      id: "architecture-a-67",
      title: "[Home] Hero Effect",
      continuousParameterGroups: [
        {
          id: "a-67-p",
          type: "SCROLL_PROGRESS",
          parameterLabel: "Scroll",
          continuousActionGroups: [
            {
              keyframe: 27,
              actionItems: [
                {
                  id: "a-67-n",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-hero-image-position.arch-variant-1",
                      selectorGuids: [
                        "a5735b5b-f19e-ce03-677e-67d74b103930",
                        "a5735b5b-f19e-ce03-677e-67d74b10394b",
                      ],
                    },
                    xValue: 0,
                    yValue: 0,
                    xUnit: "vw",
                    yUnit: "vh",
                    zUnit: "PX",
                  },
                },
              ],
            },
            {
              keyframe: 29,
              actionItems: [
                {
                  id: "a-67-n-2",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-hero-image-position.arch-variant-4",
                      selectorGuids: [
                        "a5735b5b-f19e-ce03-677e-67d74b103930",
                        "a5735b5b-f19e-ce03-677e-67d74b103943",
                      ],
                    },
                    xValue: 0,
                    yValue: 0,
                    xUnit: "vw",
                    yUnit: "vh",
                    zUnit: "PX",
                  },
                },
              ],
            },
            {
              keyframe: 31,
              actionItems: [
                {
                  id: "a-67-n-3",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-hero-image-position.arch-variant-6",
                      selectorGuids: [
                        "a5735b5b-f19e-ce03-677e-67d74b103930",
                        "a5735b5b-f19e-ce03-677e-67d74b103953",
                      ],
                    },
                    xValue: 0,
                    yValue: 0,
                    xUnit: "vw",
                    yUnit: "vh",
                    zUnit: "PX",
                  },
                },
              ],
            },
            {
              keyframe: 33,
              actionItems: [
                {
                  id: "a-67-n-4",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-hero-image-position.arch-variant-5",
                      selectorGuids: [
                        "a5735b5b-f19e-ce03-677e-67d74b103930",
                        "a5735b5b-f19e-ce03-677e-67d74b103952",
                      ],
                    },
                    xValue: 0,
                    yValue: 0,
                    xUnit: "vw",
                    yUnit: "vh",
                    zUnit: "PX",
                  },
                },
              ],
            },
            {
              keyframe: 39,
              actionItems: [
                {
                  id: "a-67-n-5",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-hero-image-position.arch-variant-2",
                      selectorGuids: [
                        "a5735b5b-f19e-ce03-677e-67d74b103930",
                        "a5735b5b-f19e-ce03-677e-67d74b103946",
                      ],
                    },
                    xValue: 0,
                    yValue: 0,
                    xUnit: "vw",
                    yUnit: "vh",
                    zUnit: "PX",
                  },
                },
              ],
            },
            {
              keyframe: 41,
              actionItems: [
                {
                  id: "a-67-n-6",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-hero-image-position.arch-variant-3",
                      selectorGuids: [
                        "a5735b5b-f19e-ce03-677e-67d74b103930",
                        "a5735b5b-f19e-ce03-677e-67d74b103942",
                      ],
                    },
                    xValue: 0,
                    yValue: 0,
                    xUnit: "vw",
                    yUnit: "vh",
                    zUnit: "PX",
                  },
                },
              ],
            },
            {
              keyframe: 70,
              actionItems: [
                {
                  id: "a-67-n-7",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-hero-image-position.arch-variant-1",
                      selectorGuids: [
                        "a5735b5b-f19e-ce03-677e-67d74b103930",
                        "a5735b5b-f19e-ce03-677e-67d74b10394b",
                      ],
                    },
                    xValue: 50,
                    yValue: -20,
                    xUnit: "vw",
                    yUnit: "vh",
                    zUnit: "PX",
                  },
                },
                {
                  id: "a-67-n-8",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-hero-image-position.arch-variant-4",
                      selectorGuids: [
                        "a5735b5b-f19e-ce03-677e-67d74b103930",
                        "a5735b5b-f19e-ce03-677e-67d74b103943",
                      ],
                    },
                    xValue: -50,
                    yValue: 70,
                    xUnit: "vw",
                    yUnit: "vh",
                    zUnit: "PX",
                  },
                },
                {
                  id: "a-67-n-9",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-hero-image-position.arch-variant-6",
                      selectorGuids: [
                        "a5735b5b-f19e-ce03-677e-67d74b103930",
                        "a5735b5b-f19e-ce03-677e-67d74b103953",
                      ],
                    },
                    xValue: -50,
                    yValue: -40,
                    xUnit: "vw",
                    yUnit: "vh",
                    zUnit: "PX",
                  },
                },
                {
                  id: "a-67-n-10",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-hero-image-position.arch-variant-5",
                      selectorGuids: [
                        "a5735b5b-f19e-ce03-677e-67d74b103930",
                        "a5735b5b-f19e-ce03-677e-67d74b103952",
                      ],
                    },
                    xValue: 40,
                    yValue: -90,
                    xUnit: "vw",
                    yUnit: "vh",
                    zUnit: "PX",
                  },
                },
                {
                  id: "a-67-n-11",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-hero-image-position.arch-variant-2",
                      selectorGuids: [
                        "a5735b5b-f19e-ce03-677e-67d74b103930",
                        "a5735b5b-f19e-ce03-677e-67d74b103946",
                      ],
                    },
                    xValue: 30,
                    yValue: 60,
                    xUnit: "vw",
                    yUnit: "vh",
                    zUnit: "PX",
                  },
                },
                {
                  id: "a-67-n-12",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-hero-image-position.arch-variant-3",
                      selectorGuids: [
                        "a5735b5b-f19e-ce03-677e-67d74b103930",
                        "a5735b5b-f19e-ce03-677e-67d74b103942",
                      ],
                    },
                    xValue: -20,
                    yValue: -70,
                    xUnit: "vw",
                    yUnit: "vh",
                    zUnit: "PX",
                  },
                },
              ],
            },
          ],
        },
      ],
      createdOn: 1711465748786,
    },
    "architecture-a-4": {
      id: "architecture-a-4",
      title: "[Home] Carousel Images",
      continuousParameterGroups: [
        {
          id: "a-4-p",
          type: "SCROLL_PROGRESS",
          parameterLabel: "Scroll",
          continuousActionGroups: [
            {
              keyframe: 0,
              actionItems: [
                {
                  id: "a-4-n",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-carousel-content",
                      selectorGuids: ["caf80f05-3bce-bf2e-e386-1fb7951990e5"],
                    },
                    xValue: 13,
                    xUnit: "%",
                    yUnit: "PX",
                    zUnit: "PX",
                  },
                },
              ],
            },
            {
              keyframe: 100,
              actionItems: [
                {
                  id: "a-4-n-2",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-carousel-content",
                      selectorGuids: ["caf80f05-3bce-bf2e-e386-1fb7951990e5"],
                    },
                    xValue: 0,
                    xUnit: "%",
                    yUnit: "PX",
                    zUnit: "PX",
                  },
                },
              ],
            },
          ],
        },
      ],
      createdOn: 1712927823149,
    },
    "architecture-a-5": {
      id: "architecture-a-5",
      title: "[H3 Heading] - Fill Text On Scroll",
      continuousParameterGroups: [
        {
          id: "a-5-p",
          type: "SCROLL_PROGRESS",
          parameterLabel: "Scroll",
          continuousActionGroups: [
            {
              keyframe: 12,
              actionItems: [
                {
                  id: "a-5-n",
                  actionTypeId: "STYLE_SIZE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-intro-heading.arch-variant-1st",
                      selectorGuids: [
                        "62569739-dbee-926f-eb2c-b377f7d983af",
                        "62569739-dbee-926f-eb2c-b377f7d983b0",
                      ],
                    },
                    widthValue: 0,
                    widthUnit: "%",
                    heightUnit: "PX",
                    locked: false,
                  },
                },
              ],
            },
            {
              keyframe: 27,
              actionItems: [
                {
                  id: "a-5-n-2",
                  actionTypeId: "STYLE_SIZE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-intro-heading.arch-variant-1st",
                      selectorGuids: [
                        "62569739-dbee-926f-eb2c-b377f7d983af",
                        "62569739-dbee-926f-eb2c-b377f7d983b0",
                      ],
                    },
                    widthValue: 100,
                    widthUnit: "%",
                    heightUnit: "PX",
                    locked: false,
                  },
                },
                {
                  id: "a-5-n-3",
                  actionTypeId: "STYLE_SIZE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-intro-heading.arch-variant-2nd",
                      selectorGuids: [
                        "62569739-dbee-926f-eb2c-b377f7d983af",
                        "62569739-dbee-926f-eb2c-b377f7d983b1",
                      ],
                    },
                    widthValue: 0,
                    widthUnit: "%",
                    heightUnit: "PX",
                    locked: false,
                  },
                },
              ],
            },
            {
              keyframe: 42,
              actionItems: [
                {
                  id: "a-5-n-4",
                  actionTypeId: "STYLE_SIZE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-intro-heading.arch-variant-2nd",
                      selectorGuids: [
                        "62569739-dbee-926f-eb2c-b377f7d983af",
                        "62569739-dbee-926f-eb2c-b377f7d983b1",
                      ],
                    },
                    widthValue: 100,
                    widthUnit: "%",
                    heightUnit: "PX",
                    locked: false,
                  },
                },
                {
                  id: "a-5-n-5",
                  actionTypeId: "STYLE_SIZE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-intro-heading.arch-variant-3rd",
                      selectorGuids: [
                        "62569739-dbee-926f-eb2c-b377f7d983af",
                        "62569739-dbee-926f-eb2c-b377f7d983b2",
                      ],
                    },
                    widthValue: 0,
                    widthUnit: "%",
                    heightUnit: "PX",
                    locked: false,
                  },
                },
              ],
            },
            {
              keyframe: 57,
              actionItems: [
                {
                  id: "a-5-n-6",
                  actionTypeId: "STYLE_SIZE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-intro-heading.arch-variant-3rd",
                      selectorGuids: [
                        "62569739-dbee-926f-eb2c-b377f7d983af",
                        "62569739-dbee-926f-eb2c-b377f7d983b2",
                      ],
                    },
                    widthValue: 100,
                    widthUnit: "%",
                    heightUnit: "PX",
                    locked: false,
                  },
                },
                {
                  id: "a-5-n-7",
                  actionTypeId: "STYLE_SIZE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-intro-heading.arch-variant-4th",
                      selectorGuids: [
                        "62569739-dbee-926f-eb2c-b377f7d983af",
                        "5599b7bd-f490-e3ce-af1f-fb6c1df965e8",
                      ],
                    },
                    widthValue: 0,
                    widthUnit: "%",
                    heightUnit: "PX",
                    locked: false,
                  },
                },
              ],
            },
            {
              keyframe: 72,
              actionItems: [
                {
                  id: "a-5-n-8",
                  actionTypeId: "STYLE_SIZE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-intro-heading.arch-variant-4th",
                      selectorGuids: [
                        "62569739-dbee-926f-eb2c-b377f7d983af",
                        "5599b7bd-f490-e3ce-af1f-fb6c1df965e8",
                      ],
                    },
                    widthValue: 100,
                    widthUnit: "%",
                    heightUnit: "PX",
                    locked: false,
                  },
                },
              ],
            },
          ],
        },
      ],
      createdOn: 1701777144057,
    },
    "architecture-a-6": {
      id: "architecture-a-6",
      title: "Circle Animation",
      continuousParameterGroups: [
        {
          id: "a-6-p",
          type: "SCROLL_PROGRESS",
          parameterLabel: "Scroll",
          continuousActionGroups: [
            {
              keyframe: 5,
              actionItems: [
                {
                  id: "a-6-n",
                  actionTypeId: "STYLE_SIZE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-circle-bg",
                      selectorGuids: ["47be39d1-21cd-1243-f250-b751fb9f842f"],
                    },
                    heightValue: 80,
                    widthUnit: "PX",
                    heightUnit: "%",
                    locked: false,
                  },
                },
                {
                  id: "a-6-n-3",
                  actionTypeId: "STYLE_SIZE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-circle-shape",
                      selectorGuids: ["074a2a4c-f303-415f-0731-0231333bbbb2"],
                    },
                    heightValue: 100,
                    widthUnit: "PX",
                    heightUnit: "%",
                    locked: false,
                  },
                },
              ],
            },
            {
              keyframe: 40,
              actionItems: [
                {
                  id: "a-6-n-2",
                  actionTypeId: "STYLE_SIZE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-circle-bg",
                      selectorGuids: ["47be39d1-21cd-1243-f250-b751fb9f842f"],
                    },
                    heightValue: 100,
                    widthUnit: "PX",
                    heightUnit: "%",
                    locked: false,
                  },
                },
                {
                  id: "a-6-n-4",
                  actionTypeId: "STYLE_SIZE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".arch-circle-shape",
                      selectorGuids: ["074a2a4c-f303-415f-0731-0231333bbbb2"],
                    },
                    heightValue: 0,
                    widthUnit: "PX",
                    heightUnit: "%",
                    locked: false,
                  },
                },
              ],
            },
          ],
        },
      ],
      createdOn: 1714392236015,
    },
    "architecture-a-7": {
      id: "architecture-a-7",
      title: "Big Heading Carousel",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-7-n",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  selector:
                    ":where(.site-architecture) .arch-big-heading-carousel",
                  selectorGuids: ["b6e0493d-6a47-291d-2027-a60e4f9fd2b7"],
                },
                xValue: 34.28,
                xUnit: "%",
                yUnit: "PX",
                zUnit: "PX",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-7-n-2",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 25000,
                target: {
                  selector:
                    ":where(.site-architecture) .arch-big-heading-carousel",
                  selectorGuids: ["b6e0493d-6a47-291d-2027-a60e4f9fd2b7"],
                },
                xValue: 0.63,
                xUnit: "%",
                yUnit: "PX",
                zUnit: "PX",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-7-n-3",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {
                  selector:
                    ":where(.site-architecture) .arch-big-heading-carousel",
                  selectorGuids: ["b6e0493d-6a47-291d-2027-a60e4f9fd2b7"],
                },
                xValue: 34.28,
                xUnit: "%",
                yUnit: "PX",
                zUnit: "PX",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1714392509427,
    },
    "architecture-a-8": {
      id: "architecture-a-8",
      title: "Case Studies Carousel",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-8-n",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  selector:
                    ":where(.site-architecture) .arch-case-studies-carousel-wrapper",
                  selectorGuids: ["f604def1-116e-a3b3-a3c7-303d6531ba69"],
                },
                xValue: -112,
                xUnit: "px",
                yUnit: "PX",
                zUnit: "PX",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-8-n-2",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 25000,
                target: {
                  selector:
                    ":where(.site-architecture) .arch-case-studies-carousel-wrapper",
                  selectorGuids: ["f604def1-116e-a3b3-a3c7-303d6531ba69"],
                },
                xValue: -629,
                xUnit: "px",
                yUnit: "PX",
                zUnit: "PX",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-8-n-3",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {
                  selector:
                    ":where(.site-architecture) .arch-case-studies-carousel-wrapper",
                  selectorGuids: ["f604def1-116e-a3b3-a3c7-303d6531ba69"],
                },
                xValue: -112,
                xUnit: "px",
                yUnit: "PX",
                zUnit: "PX",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1714395103176,
    },
    "architecture-a-9": {
      id: "architecture-a-9",
      title: "Vertical Text Carousel",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-9-n",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  selector: ":where(.site-architecture) .arch-vc-content",
                  selectorGuids: ["ce452d76-b3fa-afe6-3d1f-d9dc326dd149"],
                },
                yValue: -20,
                xUnit: "PX",
                yUnit: "%",
                zUnit: "PX",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-9-n-2",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 15000,
                target: {
                  selector: ":where(.site-architecture) .arch-vc-content",
                  selectorGuids: ["ce452d76-b3fa-afe6-3d1f-d9dc326dd149"],
                },
                yValue: 30,
                xUnit: "PX",
                yUnit: "%",
                zUnit: "PX",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-9-n-3",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {
                  selector: ":where(.site-architecture) .arch-vc-content",
                  selectorGuids: ["ce452d76-b3fa-afe6-3d1f-d9dc326dd149"],
                },
                yValue: -20,
                xUnit: "PX",
                yUnit: "%",
                zUnit: "PX",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1714474977380,
    },
    "architecture-a-40": {
      id: "architecture-a-40",
      title: "Heading Animation",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-40-n",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-heading-animation",
                  selectorGuids: ["234f0cc6-2b8d-7c71-d533-c4cec4b06d3d"],
                },
                xValue: 50,
                yValue: null,
                zValue: null,
                xUnit: "deg",
                yUnit: "deg",
                zUnit: "deg",
              },
            },
            {
              id: "a-40-n-2",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-heading-animation",
                  selectorGuids: ["234f0cc6-2b8d-7c71-d533-c4cec4b06d3d"],
                },
                yValue: 115,
                xUnit: "PX",
                yUnit: "%",
                zUnit: "PX",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-40-n-4",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "outQuart",
                duration: 1000,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-heading-animation",
                  selectorGuids: ["234f0cc6-2b8d-7c71-d533-c4cec4b06d3d"],
                },
                yValue: 0,
                xUnit: "PX",
                yUnit: "%",
                zUnit: "PX",
              },
            },
            {
              id: "a-40-n-3",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 100,
                easing: "outQuart",
                duration: 1200,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-heading-animation",
                  selectorGuids: ["234f0cc6-2b8d-7c71-d533-c4cec4b06d3d"],
                },
                xValue: 0,
                yValue: 0,
                zValue: 0,
                xUnit: "deg",
                yUnit: "deg",
                zUnit: "deg",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1716367321229,
    },
    "architecture-a-53": {
      id: "architecture-a-53",
      title: "Button Circle Lottie",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-53-n",
              actionTypeId: "PLUGIN_LOTTIE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-lottie",
                  selectorGuids: ["f2761aae-4681-73d3-45c1-9fabe492928b"],
                },
                value: 0,
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-53-n-2",
              actionTypeId: "PLUGIN_LOTTIE",
              config: {
                delay: 0,
                easing: "easeInOut",
                duration: 800,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-lottie",
                  selectorGuids: ["f2761aae-4681-73d3-45c1-9fabe492928b"],
                },
                value: 97,
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1716461346065,
    },
    "architecture-a-54": {
      id: "architecture-a-54",
      title: "Button Circle Lottie Out",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-54-n-2",
              actionTypeId: "PLUGIN_LOTTIE",
              config: {
                delay: 0,
                easing: "easeInOut",
                duration: 800,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-lottie",
                  selectorGuids: ["f2761aae-4681-73d3-45c1-9fabe492928b"],
                },
                value: 0,
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1716461346065,
    },
    "architecture-a-55": {
      id: "architecture-a-55",
      title: "Circle Button Arrow",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-55-n",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-circle-button-hover",
                  selectorGuids: ["818c375d-3927-c0fb-fc11-13e963448f20"],
                },
                widthValue: 0,
                heightValue: 0,
                widthUnit: "%",
                heightUnit: "%",
                locked: false,
              },
            },
            {
              id: "a-55-n-5",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-circle-button-arrow",
                  selectorGuids: ["cd4f5386-fe2b-418b-f0c7-bbfe9fbe5397"],
                },
                xValue: 0,
                yValue: 0,
                xUnit: "px",
                yUnit: "px",
                zUnit: "PX",
              },
            },
            {
              id: "a-55-n-3",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-circle-button-arrow-absolute",
                  selectorGuids: ["f0c3def4-4acd-d470-e80d-afd51d5e0e63"],
                },
                xValue: -80,
                yValue: 80,
                xUnit: "px",
                yUnit: "px",
                zUnit: "PX",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-55-n-2",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "outQuart",
                duration: 800,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-circle-button-hover",
                  selectorGuids: ["818c375d-3927-c0fb-fc11-13e963448f20"],
                },
                widthValue: 100,
                heightValue: 100,
                widthUnit: "%",
                heightUnit: "%",
                locked: false,
              },
            },
            {
              id: "a-55-n-4",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "outQuart",
                duration: 800,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-circle-button-arrow-absolute",
                  selectorGuids: ["f0c3def4-4acd-d470-e80d-afd51d5e0e63"],
                },
                xValue: 0,
                yValue: 0,
                xUnit: "px",
                yUnit: "px",
                zUnit: "PX",
              },
            },
            {
              id: "a-55-n-6",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "outQuart",
                duration: 800,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-circle-button-arrow",
                  selectorGuids: ["cd4f5386-fe2b-418b-f0c7-bbfe9fbe5397"],
                },
                xValue: 80,
                yValue: -80,
                xUnit: "px",
                yUnit: "px",
                zUnit: "PX",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1716462626846,
    },
    "architecture-a-56": {
      id: "architecture-a-56",
      title: "Circle Button Arrow",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-56-n-4",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "outQuart",
                duration: 800,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-circle-button-hover",
                  selectorGuids: ["818c375d-3927-c0fb-fc11-13e963448f20"],
                },
                widthValue: 0,
                heightValue: 0,
                widthUnit: "%",
                heightUnit: "%",
                locked: false,
              },
            },
            {
              id: "a-56-n-5",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "outQuart",
                duration: 800,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-circle-button-arrow-absolute",
                  selectorGuids: ["f0c3def4-4acd-d470-e80d-afd51d5e0e63"],
                },
                xValue: -80,
                yValue: 80,
                xUnit: "px",
                yUnit: "px",
                zUnit: "PX",
              },
            },
            {
              id: "a-56-n-6",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "outQuart",
                duration: 800,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".arch-circle-button-arrow",
                  selectorGuids: ["cd4f5386-fe2b-418b-f0c7-bbfe9fbe5397"],
                },
                xValue: 0,
                yValue: 0,
                xUnit: "px",
                yUnit: "px",
                zUnit: "PX",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1716462626846,
    },
    "villa-a-2": {
      id: "villa-a-2",
      title: "USP / Show 2 Image",
      continuousParameterGroups: [
        {
          id: "a-2-p",
          type: "SCROLL_PROGRESS",
          parameterLabel: "Scroll",
          continuousActionGroups: [
            {
              keyframe: 0,
              actionItems: [
                {
                  id: "a-2-n-3",
                  actionTypeId: "STYLE_OPACITY",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      selector:
                        ":where(.site-villa) .villa-image-sticky-feature.villa-feature-2",
                      selectorGuids: [
                        "cc95f2db-bf8f-6eb8-5e5c-28d7571f80de",
                        "222544cc-4260-c240-42fa-16c2a4e75370",
                      ],
                    },
                    value: 0,
                    unit: "",
                  },
                },
              ],
            },
            {
              keyframe: 87,
              actionItems: [
                {
                  id: "a-2-n-4",
                  actionTypeId: "STYLE_OPACITY",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      selector:
                        ":where(.site-villa) .villa-image-sticky-feature.villa-feature-2",
                      selectorGuids: [
                        "cc95f2db-bf8f-6eb8-5e5c-28d7571f80de",
                        "222544cc-4260-c240-42fa-16c2a4e75370",
                      ],
                    },
                    value: 0,
                    unit: "",
                  },
                },
              ],
            },
            {
              keyframe: 100,
              actionItems: [
                {
                  id: "a-2-n-5",
                  actionTypeId: "STYLE_OPACITY",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      selector:
                        ":where(.site-villa) .villa-image-sticky-feature.villa-feature-2",
                      selectorGuids: [
                        "cc95f2db-bf8f-6eb8-5e5c-28d7571f80de",
                        "222544cc-4260-c240-42fa-16c2a4e75370",
                      ],
                    },
                    value: 1,
                    unit: "",
                  },
                },
              ],
            },
          ],
        },
      ],
      createdOn: 1718183044451,
    },
    "villa-a-3": {
      id: "villa-a-3",
      title: "USP / Show 3 Image",
      continuousParameterGroups: [
        {
          id: "a-3-p",
          type: "SCROLL_PROGRESS",
          parameterLabel: "Scroll",
          continuousActionGroups: [
            {
              keyframe: 0,
              actionItems: [
                {
                  id: "a-3-n",
                  actionTypeId: "STYLE_OPACITY",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      selector:
                        ":where(.site-villa) .villa-image-sticky-feature.villa-feature-3",
                      selectorGuids: [
                        "cc95f2db-bf8f-6eb8-5e5c-28d7571f80de",
                        "068b310c-c2fe-f92c-0dba-66c2f56c856e",
                      ],
                    },
                    value: 0,
                    unit: "",
                  },
                },
              ],
            },
            {
              keyframe: 88,
              actionItems: [
                {
                  id: "a-3-n-5",
                  actionTypeId: "STYLE_OPACITY",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      selector:
                        ":where(.site-villa) .villa-image-sticky-feature.villa-feature-3",
                      selectorGuids: [
                        "cc95f2db-bf8f-6eb8-5e5c-28d7571f80de",
                        "068b310c-c2fe-f92c-0dba-66c2f56c856e",
                      ],
                    },
                    value: 0,
                    unit: "",
                  },
                },
              ],
            },
            {
              keyframe: 100,
              actionItems: [
                {
                  id: "a-3-n-4",
                  actionTypeId: "STYLE_OPACITY",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      selector:
                        ":where(.site-villa) .villa-image-sticky-feature.villa-feature-3",
                      selectorGuids: [
                        "cc95f2db-bf8f-6eb8-5e5c-28d7571f80de",
                        "068b310c-c2fe-f92c-0dba-66c2f56c856e",
                      ],
                    },
                    value: 1,
                    unit: "",
                  },
                },
              ],
            },
          ],
        },
      ],
      createdOn: 1718183044451,
    },
    "villa-a-4": {
      id: "villa-a-4",
      title: "Track",
      continuousParameterGroups: [
        {
          id: "a-4-p",
          type: "SCROLL_PROGRESS",
          parameterLabel: "Scroll",
          continuousActionGroups: [
            {
              keyframe: 15,
              actionItems: [
                {
                  id: "a-4-n",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".villa-frame",
                      selectorGuids: ["f068255b-383d-6dec-2693-f814c5ceee3b"],
                    },
                    xValue: 0,
                    xUnit: "vw",
                    yUnit: "PX",
                    zUnit: "PX",
                  },
                },
              ],
            },
            {
              keyframe: 100,
              actionItems: [
                {
                  id: "a-4-n-2",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".villa-frame",
                      selectorGuids: ["f068255b-383d-6dec-2693-f814c5ceee3b"],
                    },
                    xValue: -300,
                    xUnit: "vw",
                    yUnit: "PX",
                    zUnit: "PX",
                  },
                },
              ],
            },
          ],
        },
      ],
      createdOn: 1680667020626,
    },
    "villa-slideInBottom": {
      id: "villa-slideInBottom",
      useFirstGroupAsInitialState: true,
      actionItemGroups: [
        {
          actionItems: [
            {
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                duration: 0,
                target: {
                  id: "N/A",
                  appliesTo: "TRIGGER_ELEMENT",
                  useEventTarget: true,
                },
                value: 0,
              },
            },
          ],
        },
        {
          actionItems: [
            {
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                duration: 0,
                target: {
                  id: "N/A",
                  appliesTo: "TRIGGER_ELEMENT",
                  useEventTarget: true,
                },
                xValue: 0,
                yValue: 100,
                xUnit: "PX",
                yUnit: "PX",
                zUnit: "PX",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "outQuart",
                duration: 1000,
                target: {
                  id: "N/A",
                  appliesTo: "TRIGGER_ELEMENT",
                  useEventTarget: true,
                },
                xValue: 0,
                yValue: 0,
                xUnit: "PX",
                yUnit: "PX",
                zUnit: "PX",
              },
            },
            {
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "outQuart",
                duration: 1000,
                target: {
                  id: "N/A",
                  appliesTo: "TRIGGER_ELEMENT",
                  useEventTarget: true,
                },
                value: 1,
              },
            },
          ],
        },
      ],
    },
  },
  site: {
    mediaQueries: [
      {
        key: "main",
        min: 992,
        max: 10000,
      },
      {
        key: "medium",
        min: 768,
        max: 991,
      },
      {
        key: "small",
        min: 480,
        max: 767,
      },
      {
        key: "tiny",
        min: 0,
        max: 479,
      },
    ],
  },
};
