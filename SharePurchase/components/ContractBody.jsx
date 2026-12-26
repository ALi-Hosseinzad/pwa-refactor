import { Box, Typography } from "@mui/material";
import PropTypes from "prop-types";
import { createElement, useMemo } from "react";
import SharePurchaseStyle from "../styles/SharePurchase.style";

const allowed = new Set([
  "p", "br", "strong", "em", "span", "div", "b", "i", "u", "section",
  "h1", "h2", "h3", "h4", "h5", "h6", "ol", "ul", "li", "blockquote",
  "table", "thead", "tbody", "tfoot", "tr", "th", "td", "hr",
]);

const renderNode = (node, index) => {
  if (node.nodeType === Node.TEXT_NODE) return node.textContent;
  if (node.nodeType !== Node.ELEMENT_NODE) return null;
  const tag = node.localName;
  if (["script", "style", "iframe", "object", "template"].includes(tag)) return null;
  const children = Array.from(node.childNodes, renderNode);
  if (!allowed.has(tag)) return children;
  return createElement(tag, { key: index }, ...children);
};

const ContractBody = ({ content }) => {
  const { classes } = SharePurchaseStyle();
  const body = useMemo(() => {
    if (Array.isArray(content)) {
      return content.map((part, index) => <p key={index}>{part}</p>);
    }
    const documentBody = new DOMParser().parseFromString(content, "text/html").body;
    return Array.from(documentBody.childNodes, renderNode);
  }, [content]);

  return (
    <Box sx={classes.contract}>
      <Typography sx={classes.sheetTitle}>قرارداد فروش سهام</Typography>
      <Typography sx={classes.contractSubtitle}>شرکت گروه مدیریت سرمایه‌گذاری امید</Typography>
      {body}
    </Box>
  );
};

ContractBody.propTypes = {
  content: PropTypes.oneOfType([
    PropTypes.string, PropTypes.arrayOf(PropTypes.string),
  ]).isRequired,
};

export default ContractBody;
