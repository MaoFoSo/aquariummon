
/* ═══════════════════════════════════════════════════ SHOP (im Center) ═══ */
function ShopScreen({
  player,
  onBuy,
  onClose,
  onSpin,
  onBank
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(2,12,24,.96)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      zIndex: 210,
      padding: 16,
      gap: 10,
      overflowY: "auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#7dd3fc",
      fontSize: "clamp(8px,1.6vw,13px)",
      marginTop: 6
    }
  }, "✚ AQUARIUMMON-CENTER"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#4ade80",
      fontSize: "clamp(5px,1vw,8px)"
    }
  }, "Dein Team ist vollständig geheilt!"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#fbbf24",
      fontSize: "clamp(6px,1.2vw,10px)",
      marginTop: 4
    }
  }, "💰 ", player.perlen || 0, " Perlen"), (() => {
    const dk = dealKey(todayStr()), left = dealLeft(player, todayStr());
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: "100%",
        maxWidth: 360,
        padding: 7,
        background: "#1f1405",
        border: "1px solid #f59e0b88",
        borderRadius: 5,
        color: "#fbbf24",
        fontSize: "clamp(4px,.8vw,7px)",
        lineHeight: 1.8,
        textAlign: "center"
      }
    }, "🏷️ Angebot des Tages: ", ITEMS[dk].ico, " ", ITEMS[dk].name, " für ", dealPrice(dk), " statt ", ITEMS[dk].price, " 💰", /*#__PURE__*/React.createElement("br", null), left > 0 ? "Noch " + left + " von " + DEAL_MAX + " Stück zum Angebotspreis" : "Heute ausverkauft – morgen gibt es ein neues Angebot!");
  })(), onSpin && React.createElement(WheelCard, { player, onSpin }), onBank && React.createElement(BankCard, { player, onBank }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      maxWidth: 360,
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
        fontSize: "clamp(5px,.95vw,8px)"
      }
    }, it.name, " ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#475569"
      }
    }, "(hast ", have, ")")), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#64748b",
        fontSize: "clamp(3.5px,.65vw,6px)",
        marginTop: 2
      }
    }, it.desc)), /*#__PURE__*/React.createElement("button", {
      onClick: () => onBuy(k),
      disabled: !can,
      style: {
        ...G(can ? "#041a0c" : "#0a0a14", can ? "#4ade80" : "#334155"),
        fontSize: "clamp(4px,.8vw,7px)",
        padding: "6px 8px",
        opacity: can ? 1 : .5
      }
    }, deal ? "🏷️ " : "", price, " 💰"));
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      AUDIO.sfx("back");
      onClose();
    },
    style: {
      ...G("#041624", "#38bdf8"),
      marginTop: 6
    }
  }, "← Zurück in die Stadt"));
}
