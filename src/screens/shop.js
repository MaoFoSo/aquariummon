
/* ═══════════════════════════════════════════════════ SHOP (im Center) ═══ */
function ShopScreen({
  player,
  onBuy,
  onClose,
  onSpin,
  onBank
}) {
  useAutoFocus();
  return /*#__PURE__*/React.createElement("div", {
    "data-layer": "",
    "data-scroll": "",
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(2,12,24,.96)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      zIndex: 210,
      padding: `${safe("top", 12)} ${safe("right", 12)} ${safe("bottom", 12)} ${safe("left", 12)}`,
      gap: 10,
      overflowY: "auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#7dd3fc",
      fontSize: F(15),
      marginTop: 6
    }
  }, "⚓ SEESTATION"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#4ade80",
      fontSize: F(11),
      textAlign: "center"
    }
  }, "Dein Team ist vollständig geheilt!"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#fbbf24",
      fontSize: F(13),
      marginTop: 4
    }
  }, "💰 ", player.perlen || 0, " Perlen"), (() => {
    const dk = dealKey(todayStr()), left = dealLeft(player, todayStr());
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: "100%",
        maxWidth: 600,
        padding: 7,
        background: "#1f1405",
        border: "1px solid #f59e0b88",
        borderRadius: 5,
        color: "#fbbf24",
        fontFamily: TXT_FONT, fontSize: F(13),
        lineHeight: 1.8,
        textAlign: "center"
      }
    }, "🏷️ Angebot des Tages: ", ITEMS[dk].ico, " ", ITEMS[dk].name, " für ", dealPrice(dk), " statt ", ITEMS[dk].price, " 💰", /*#__PURE__*/React.createElement("br", null), left > 0 ? "Noch " + left + " von " + DEAL_MAX + " Stück zum Angebotspreis" : "Heute ausverkauft – morgen gibt es ein neues Angebot!");
  })(), onSpin && React.createElement(WheelCard, { player, onSpin }), onBank && React.createElement(BankCard, { player, onBank }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      maxWidth: 600,
      display: "flex",
      flexDirection: "column",
      gap: 7
    }
  }, SHOP_KEYS.map(k => {
    const it = ITEMS[k];
    const deal = k === dealKey(todayStr()) && dealLeft(player, todayStr()) > 0;
    const price = deal ? dealPrice(k) : it.price;
    const can = (player.perlen || 0) >= price;
    const have = (player.items || {})[k] || 0;
    return /*#__PURE__*/React.createElement("div", {
      key: k,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: 9,
        background: deal ? "#1a1306" : "#0a1420",
        border: "1px solid " + (deal ? "#f59e0b" : "#1e3a5a"),
        borderRadius: 5
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 20
      }
    }, it.ico), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#e0f2fe",
        fontSize: F(11)
      }
    }, it.name, " ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#94a3b8"
      }
    }, "(hast ", have, ")")), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#a3b3c7",
        fontFamily: TXT_FONT, fontSize: F(13),
        marginTop: 2
      }
    }, it.desc)), /*#__PURE__*/React.createElement("button", {
      onClick: () => onBuy(k),
      disabled: !can,
      style: {
        ...G(can ? "#041a0c" : "#0a0a14", can ? "#4ade80" : "#8fa1b8"),
        fontSize: F(10),
        padding: "6px 8px",
        opacity: can ? 1 : .5
      }
    }, deal ? "🏷️ " : "", price, " 💰"));
  })), React.createElement("button", {
    onClick: () => {
      AUDIO.sfx("back");
      onClose();
    },
    "data-back": "",
    style: { ...G("#041624", "#38bdf8"), position: "sticky", bottom: 0, width: "100%", maxWidth: 600, flex: "0 0 auto", marginTop: 6, boxShadow: "0 0 0 12px rgb(2,12,24)" }
  }, "← Zurück in die Stadt"));
}
