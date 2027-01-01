"use client";

import { useId, useState } from "react";
import { Path } from "../../blog/_parts/parts";
import { businesses, replyKinds, replyTimes, writeReplies, type Business, type ReplyDetails, type ReplyTime } from "./auto-replies";
import { Choice, CopyButton, TextField } from "./fields";

export function AutoReplyGenerator() {
  const id = useId();
  const [details, setDetails] = useState<ReplyDetails>({
    kind: "greeting",
    business: "shop",
    name: "",
    hours: "",
    holiday: "",
    back: "",
    soon: "within an hour",
    link: "",
    emoji: true,
  });
  const change = (part: Partial<ReplyDetails>) => setDetails((now) => ({ ...now, ...part }));
  const kind = replyKinds.find(({ value }) => value === details.kind)!;

  return (
    <div className="tool">
      <div className="tool-form">
        <Choice legend="What is the message for?" value={details.kind} options={replyKinds} onChange={(kind) => change({ kind })} />
        <TextField label="Business name" value={details.name} onChange={(name) => change({ name })} placeholder="Northside Furniture" />
        {kind.asks && (
          <div className="tool-field">
            <label htmlFor={`${id}-business`}>Kind of business</label>
            <select id={`${id}-business`} value={details.business} onChange={(event) => change({ business: event.target.value as Business })}>
              {businesses.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </select>
          </div>
        )}
        {details.kind === "away" && (
          <TextField label="Opening hours" value={details.hours} onChange={(hours) => change({ hours })} placeholder="9 AM to 6 PM, Monday to Saturday" />
        )}
        {details.kind === "holiday" && (
          <div className="tool-pair">
            <TextField label="Closed for" value={details.holiday} onChange={(holiday) => change({ holiday })} placeholder="Easter" />
            <TextField label="Back on" value={details.back} onChange={(back) => change({ back })} placeholder="Tuesday 30 March" />
          </div>
        )}
        {kind.waits && (
          <div className="tool-field">
            <label htmlFor={`${id}-soon`}>When you’ll reply</label>
            <select id={`${id}-soon`} value={details.soon} onChange={(event) => change({ soon: event.target.value as ReplyTime })}>
              {replyTimes.map((time) => <option key={time}>{time}</option>)}
            </select>
          </div>
        )}
        <TextField
          label={details.kind === "price" ? "Link to your price list" : "Link to your website or menu"}
          optional
          type="url"
          value={details.link}
          onChange={(link) => change({ link })}
          placeholder="https://"
        />
        <label className="tool-check">
          <input type="checkbox" checked={details.emoji} onChange={(event) => change({ emoji: event.target.checked })} />
          Add an emoji to the friendly version
        </label>
      </div>
      <div className="tool-out">
        <h2>Three versions to copy</h2>
        <ul className="tool-replies">
          {writeReplies(details).map(({ tone, text }) => (
            <li key={tone}>
              <h3>{tone}</h3>
              <p>{text}</p>
              <CopyButton text={text} quiet label={`Copy ${tone.toLowerCase()}`} />
            </li>
          ))}
        </ul>
        <p className="tool-more">Paste it in the WhatsApp Business app, under <Path>{kind.paste}</Path>.</p>
      </div>
    </div>
  );
}
