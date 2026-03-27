import Map "mo:core/Map";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";

actor {
  type ScoreEntry = {
    sessionId : Text;
    score : Nat;
  };

  module ScoreEntry {
    public func compareByScore(a : ScoreEntry, b : ScoreEntry) : Order.Order {
      Nat.compare(b.score, a.score);
    };
  };

  type GameType = {
    #NumbersGame;
    #AlphabetGame;
    #ColorsGame;
  };

  let numbersHighScores = Map.empty<Text, Nat>();
  let alphabetHighScores = Map.empty<Text, Nat>();
  let colorsHighScores = Map.empty<Text, Nat>();

  func getHighScores(gameType : GameType) : Map.Map<Text, Nat> {
    switch (gameType) {
      case (#NumbersGame) { numbersHighScores };
      case (#AlphabetGame) { alphabetHighScores };
      case (#ColorsGame) { colorsHighScores };
    };
  };

  func getTopScores(gameType : GameType, limit : Nat) : [ScoreEntry] {
    let highScores = getHighScores(gameType);
    let entries = highScores.toArray();
    let scoreEntries = entries.map(func((sessionId, score)) { { sessionId; score } });
    let sorted = scoreEntries.sort(ScoreEntry.compareByScore);
    sorted.sliceToArray(0, Nat.min(limit, sorted.size()));
  };

  public query ({ caller }) func getNumberGameTopScores(limit : Nat) : async [ScoreEntry] {
    getTopScores(#NumbersGame, limit);
  };

  public query ({ caller }) func getAlphabetGameTopScores(limit : Nat) : async [ScoreEntry] {
    getTopScores(#AlphabetGame, limit);
  };

  public query ({ caller }) func getColorsGameTopScores(limit : Nat) : async [ScoreEntry] {
    getTopScores(#ColorsGame, limit);
  };

  func updateHighScore(gameType : GameType, sessionId : Text, score : Nat) : Nat {
    let highScores = getHighScores(gameType);
    switch (highScores.get(sessionId)) {
      case (null) {
        highScores.add(sessionId, score);
        score;
      };
      case (?currentHighScore) {
        let newHighScore = Nat.max(currentHighScore, score);
        highScores.add(sessionId, newHighScore);
        newHighScore;
      };
    };
  };

  public shared ({ caller }) func submitNumbersScore(sessionId : Text, score : Nat) : async Nat {
    updateHighScore(#NumbersGame, sessionId, score);
  };

  public shared ({ caller }) func submitAlphabetScore(sessionId : Text, score : Nat) : async Nat {
    updateHighScore(#AlphabetGame, sessionId, score);
  };

  public shared ({ caller }) func submitColorsScore(sessionId : Text, score : Nat) : async Nat {
    updateHighScore(#ColorsGame, sessionId, score);
  };

  func getSessionScore(gameType : GameType, sessionId : Text) : Nat {
    let highScores = getHighScores(gameType);
    switch (highScores.get(sessionId)) {
      case (null) { Runtime.trap("Score not found for session: " # sessionId) };
      case (?score) { score };
    };
  };

  public query ({ caller }) func getNumbersGameScore(sessionId : Text) : async Nat {
    getSessionScore(#NumbersGame, sessionId);
  };

  public query ({ caller }) func getAlphabetGameScore(sessionId : Text) : async Nat {
    getSessionScore(#AlphabetGame, sessionId);
  };

  public query ({ caller }) func getColorsGameScore(sessionId : Text) : async Nat {
    getSessionScore(#ColorsGame, sessionId);
  };
};
