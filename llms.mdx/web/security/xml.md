# XML (/web/security/xml)

## Attack [#attack]

Inline document type definition in XML
led to dangerous macros:

- XML bombs.
- XML external entities.

## Protection [#protection]

- Disable DTD (Document Type Definitions) parse in XML parser:
  `xml2js`, `parse-xml`, `node-xml`.
- Least privilege principle.