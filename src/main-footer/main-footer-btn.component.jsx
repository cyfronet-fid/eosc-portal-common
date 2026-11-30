import PropTypes from "prop-types";
import { Component } from "preact";
import { usePropTypes } from "../../core/utils";
import ExternalLinkIcon from "../shared/external-link-icon.component";

const externalLinkLabels = new Set([
  "About",
  "Services",
  "Pilots",
  "Events",
  "News",
  "Terms of Use",
  "Privacy Notice"
]);

export default class EoscMainFooterBtn extends Component {
  static propTypes = {
    label: PropTypes.string.isRequired,
    url: PropTypes.string.isRequired,
    isActive: PropTypes.bool.isRequired
  };

  render(props) {
    const { url, label, isActive } = usePropTypes(props, EoscMainFooterBtn);
    return (
      <li>
        <a className={isActive ? "active" : ""} href={url}>
          {label}
          {externalLinkLabels.has(label) && <ExternalLinkIcon />}
        </a>
      </li>
    );
  }
}
