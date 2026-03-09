import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Set "mo:core/Set";
import Order "mo:core/Order";
import Principal "mo:core/Principal";

actor {
  type GuideStep = {
    id : Nat;
    title : Text;
    description : Text;
    keyPoints : [Text];
    youtubeVideoId : Text;
    phase : Text;
    phaseOrder : Nat;
    stepOrder : Nat;
  };

  module GuideStep {
    public func compare(step1 : GuideStep, step2 : GuideStep) : Order.Order {
      switch (Nat.compare(step1.phaseOrder, step2.phaseOrder)) {
        case (#equal) { Nat.compare(step1.stepOrder, step2.stepOrder) };
        case (order) { order };
      };
    };
  };

  let steps = Map.empty<Nat, GuideStep>();
  let userProgress = Map.empty<Principal, Set.Set<Nat>>();

  func prepopulateSteps() {
    if (steps.isEmpty()) {
      let initialSteps : [GuideStep] = [
        // Getting Started
        {
          id = 1;
          title = "What is Cryptocurrency?";
          description = "Learn the basics of digital currencies like Bitcoin and Ethereum.";
          keyPoints = ["Decentralized", "Blockchain technology", "Types of cryptocurrencies"];
          youtubeVideoId = "VID123";
          phase = "Getting Started";
          phaseOrder = 1;
          stepOrder = 1;
        },
        {
          id = 2;
          title = "Setting Up a Crypto Wallet";
          description = "Understand different types of wallets and how to secure your assets.";
          keyPoints = ["Hardware wallets", "Software wallets", "Private keys"];
          youtubeVideoId = "VID124";
          phase = "Getting Started";
          phaseOrder = 1;
          stepOrder = 2;
        },
        {
          id = 3;
          title = "Choosing an Exchange";
          description = "How to select a safe and reliable crypto exchange.";
          keyPoints = ["Centralized vs Decentralized", "Security measures", "Fees"];
          youtubeVideoId = "VID125";
          phase = "Getting Started";
          phaseOrder = 1;
          stepOrder = 3;
        },
        // Understanding Markets
        {
          id = 4;
          title = "Market Basics";
          description = "Understanding market terminology and types of orders.";
          keyPoints = ["Market vs Limit Orders", "Bid/Ask", "Liquidity"];
          youtubeVideoId = "VID126";
          phase = "Understanding Markets";
          phaseOrder = 2;
          stepOrder = 1;
        },
        {
          id = 5;
          title = "Reading Charts";
          description = "Introduction to chart analysis and common indicators.";
          keyPoints = ["Candlesticks", "Volume", "Moving Averages"];
          youtubeVideoId = "VID127";
          phase = "Understanding Markets";
          phaseOrder = 2;
          stepOrder = 2;
        },
        // Executing Trades
        {
          id = 6;
          title = "Placing Your First Trade";
          description = "Step-by-step guide to buying and selling crypto.";
          keyPoints = ["Order placement", "Transaction fees", "Confirmation"];
          youtubeVideoId = "VID128";
          phase = "Executing Trades";
          phaseOrder = 3;
          stepOrder = 1;
        },
        {
          id = 7;
          title = "Using Stop-Loss and Take-Profit";
          description = "How to manage risk using stop-loss and take-profit orders.";
          keyPoints = ["Order setup", "Risk management", "Automating exits"];
          youtubeVideoId = "VID129";
          phase = "Executing Trades";
          phaseOrder = 3;
          stepOrder = 2;
        },
        // Risk Management
        {
          id = 8;
          title = "Diversification Strategies";
          description = "Importance of diversifying your portfolio.";
          keyPoints = ["Asset allocation", "Risk reduction", "Long-term growth"];
          youtubeVideoId = "VID130";
          phase = "Risk Management";
          phaseOrder = 4;
          stepOrder = 1;
        },
        {
          id = 9;
          title = "Avoiding Common Mistakes";
          description = "Learn how to avoid pitfalls in crypto trading.";
          keyPoints = ["FOMO", "Overtrading", "Security risks"];
          youtubeVideoId = "VID131";
          phase = "Risk Management";
          phaseOrder = 4;
          stepOrder = 2;
        },
        // Advanced Strategies
        {
          id = 10;
          title = "Technical Analysis";
          description = "Advanced chart reading techniques and indicators.";
          keyPoints = ["RSI", "MACD", "Fibonacci retracement"];
          youtubeVideoId = "VID132";
          phase = "Advanced Strategies";
          phaseOrder = 5;
          stepOrder = 1;
        },
        {
          id = 11;
          title = "Fundamental Analysis";
          description = "Evaluating crypto projects and market health.";
          keyPoints = ["Whitepapers", "Ecosystem analysis", "Tokenomics"];
          youtubeVideoId = "VID133";
          phase = "Advanced Strategies";
          phaseOrder = 5;
          stepOrder = 2;
        },
        {
          id = 12;
          title = "Staking and Yield Farming";
          description = "How to earn passive income with your crypto.";
          keyPoints = ["Proof of Stake", "Liquidity pools", "Risks vs rewards"];
          youtubeVideoId = "VID134";
          phase = "Advanced Strategies";
          phaseOrder = 5;
          stepOrder = 3;
        },
        {
          id = 13;
          title = "Leveraged Trading";
          description = "Introduction to margin and leveraged trading.";
          keyPoints = ["Leverage ratios", "Liquidation risks", "Proper use cases"];
          youtubeVideoId = "VID135";
          phase = "Advanced Strategies";
          phaseOrder = 5;
          stepOrder = 4;
        },
        {
          id = 14;
          title = "Staying Secure";
          description = "Protecting your assets from threats and scams.";
          keyPoints = ["Phishing attacks", "2FA", "Recovery practices"];
          youtubeVideoId = "VID136";
          phase = "Risk Management";
          phaseOrder = 4;
          stepOrder = 3;
        },
      ];

      for (step in initialSteps.values()) {
        if (steps.containsKey(step.id)) {
          Runtime.trap("Duplicate guide step id: " # step.id.toText());
        };
        steps.add(step.id, step);
      };
    };
  };

  public query ({ caller }) func getAllSteps() : async [GuideStep] {
    steps.values().toArray().sort();
  };

  public query ({ caller }) func getStepById(id : Nat) : async GuideStep {
    switch (steps.get(id)) {
      case (null) { Runtime.trap("Step not found") };
      case (?step) { step };
    };
  };

  public query ({ caller }) func getUserProgress() : async [Nat] {
    switch (userProgress.get(caller)) {
      case (null) { [] };
      case (?completedSteps) { completedSteps.toArray() };
    };
  };

  public shared ({ caller }) func markStepComplete(stepId : Nat) : async () {
    if (not steps.containsKey(stepId)) {
      Runtime.trap("Step not found");
    };

    let completedSteps = switch (userProgress.get(caller)) {
      case (null) { Set.singleton<Nat>(stepId) };
      case (?set) {
        set.add(stepId);
        set;
      };
    };

    userProgress.add(caller, completedSteps);
  };

  public shared ({ caller }) func markStepIncomplete(stepId : Nat) : async () {
    switch (userProgress.get(caller)) {
      case (null) { Runtime.trap("No completed steps") };
      case (?set) {
        set.remove(stepId);
        userProgress.add(caller, set);
      };
    };
  };

  prepopulateSteps();
};
