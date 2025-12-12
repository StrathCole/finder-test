import { useState } from "react";
import { AccAddress, ValAddress } from "@terra-money/terra.js";
import Card from "../../components/Card";
import Address from "../../components/Address";
import Icon from "../../components/Icon";
import s from "./BlockEvents.module.scss";

interface Props {
  events: BlockEvent[];
}

const parseValue = (str: string) =>
  AccAddress.validate(str) || ValAddress.validate(str) ? (
    <Address address={str} />
  ) : (
    str
  );

const BlockEvents = ({ events }: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  if (!events || events.length === 0) {
    return null;
  }

  // Group events by stage
  const eventsByStage = events.reduce((acc, event) => {
    const stage = event.stage || "unknown";
    if (!acc[stage]) {
      acc[stage] = [];
    }
    acc[stage].push(event);
    return acc;
  }, {} as Record<string, BlockEvent[]>);

  const stages = Object.keys(eventsByStage);

  return (
    <Card
      title={
        <div className={s.header}>
          <span>Block Events ({events.length})</span>
          <button className={s.toggleButton} onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? "Hide" : "Show"}
            <Icon name={isOpen ? "expand_less" : "expand_more"} size={18} />
          </button>
        </div>
      }
      bordered
    >
      {isOpen && (
        <div className={s.eventsContainer}>
          {stages.map(stage => (
            <div key={stage} className={s.stageSection}>
              <h3 className={s.stageName}>{stage}</h3>
              {eventsByStage[stage].map((event, eventIndex) => (
                <div key={eventIndex} className={s.eventBox}>
                  <h4 className={s.eventType}>{event.type}</h4>
                  <table className={s.attributes}>
                    <tbody>
                      {event.attributes.map((attr, attrIndex) => (
                        <tr key={attrIndex}>
                          <th className={s.attrKey}>{attr.key}</th>
                          <td className={s.attrValue}>
                            {attr.value ? parseValue(attr.value) : "-"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

export default BlockEvents;
