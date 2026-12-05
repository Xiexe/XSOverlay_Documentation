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

const TOP_RIGHT_FIELDS: Field<SettingMetaProps>[] = [
  ['range', 'Range'],
  ['options', 'Options'],
  ['default', 'Default'],
]

const BELOW_FIELDS: Field<SettingMetaProps>[] = [
  ['shownWhen', 'Shown when'],
  ['unlockedBy', 'Unlocked by'],
]

export function SettingMeta(props: SettingMetaProps) {
  const hasTopRight = TOP_RIGHT_FIELDS.some(([key]) => Boolean(props[key]))
  const hasBelow = BELOW_FIELDS.some(([key]) => Boolean(props[key]))

  return (
    <>
      {hasTopRight && (
        <div className="meta meta--top-right">
          {TOP_RIGHT_FIELDS.map(([key, label]) => props[key] && (
            <span key={String(key)} className="meta-chip">
              <span className="meta-label">{label}</span>
              {props[key]}
            </span>
          ))}
        </div>
      )}
      {hasBelow && <Meta props={props} fields={BELOW_FIELDS} />}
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
