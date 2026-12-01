import PropTypes from "prop-types";
import { h, Component } from "preact";
import { usePropTypes } from "../../core/utils";
import ExternalLinkIcon from "../shared/external-link-icon.component";

const externalLinkLabels = new Set(["About EOSC", "Discovery Hub", "Monitoring", "Status"]);

export default class EoscMainHeaderBtn extends Component {
  static propTypes = {
    label: PropTypes.string.isRequired,
    url: PropTypes.string.isRequired,
    isActive: PropTypes.bool.isRequired
  };

  render(props) {
    const { url, label, isActive } = usePropTypes(props, EoscMainHeaderBtn);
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
