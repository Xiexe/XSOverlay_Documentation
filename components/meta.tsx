import React from 'react'

type Field<P> = [keyof P, string]

function Meta<P extends Record<string, string | undefined>>({ props, fields }: { props: P, fields: Field<P>[] }) {
  return (
    <div className="meta">
      {fields.map(([key, label]) => props[key] && (
        <span key={String(key)} className="meta-chip">
          <span className="meta-label">{label}</span>
          {props[key]}
        </span>
      ))}
    </div>
  )
}

type SettingMetaProps = {
  default?: string
  range?: string
  options?: string
  shownWhen?: string
  unlockedBy?: string
}

const SETTING_FIELDS: Field<SettingMetaProps>[] = [
  ['range', 'Range'],
  ['options', 'Options'],
  ['shownWhen', 'Shown when'],
  ['unlockedBy', 'Unlocked by'],
]

export function SettingMeta({ default: defaultValue, ...rest }: SettingMetaProps) {
  const hasOther = SETTING_FIELDS.some(([key]) => Boolean(rest[key]))

  return (
    <>
      {defaultValue && (
        <span className="meta-chip meta-chip--default">
          <span className="meta-label">Default</span>
          {defaultValue}
        </span>
      )}
      {hasOther && <Meta props={rest} fields={SETTING_FIELDS} />}
    </>
  )
}

type CommandMetaProps = {
  jsonData?: string
  rawData?: string
  response?: string
}

export function CommandMeta(props: CommandMetaProps) {
  return <Meta props={props} fields={[
    ['jsonData', 'jsonData'],
    ['rawData', 'rawData'],
    ['response', 'Response'],
  ]} />
}
