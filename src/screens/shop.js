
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
      background: "#fffaec",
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
      color: "#1f6f95",
      fontSize: F(15),
      marginTop: 6
    }
  }, "⚓ SEESTATION"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#2c7a45",
      fontSize: F(11),
      textAlign: "center"
    }
  }, "Dein Team ist vollständig geheilt!"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#96590c",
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
        background: "#fff0c4",
        border: "1px solid #d08a1c88",
        borderRadius: 12,
        color: "#96590c",
        fontFamily: TXT_FONT, fontSize: FT(13),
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
        background: deal ? "#fff0c4" : "#fffaf0",
        border: "1px solid " + (deal ? "#d08a1c" : "#d9c49c"),
        borderRadius: 12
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
        color: "#1d2c4d",
        fontSize: F(11)
      }
    }, it.name, " ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#5a6a8c"
      }
    }, "(hast ", have, ")")), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#56647f",
        fontFamily: TXT_FONT, fontSize: FT(13),
        marginTop: 2
      }
    }, it.desc)), /*#__PURE__*/React.createElement("button", {
      onClick: () => onBuy(k),
      disabled: !can,
      style: {
        ...G(can ? "#e4f6d8" : "#efe6d2", can ? "#2c7a45" : "#66748f"),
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
    style: { ...G("#fffaf0", "#23709b"), position: "sticky", bottom: 0, width: "100%", maxWidth: 600, flex: "0 0 auto", marginTop: 6, boxShadow: "0 3px 0 #23709b, 0 0 0 14px #fffaec" }
  }, "← Zurück in die Stadt"));
}
