/**
 * The same three calls in every language — used to show API parity.
 */
export const PARITY_SNIPPETS = [
  {
    label: 'JavaScript',
    lang: 'ts',
    code: `import { cpfFmt, cpfVal, cnpjGen } from 'br-utils'

cpfVal('111.444.777-35')                 // true
cpfFmt('11144477735', { hidden: true })  // '111.***.***-**'
cnpjGen({ format: true })                // e.g. '1G.JTR.3J3/XSSA-96'`,
  },
  {
    label: 'PHP',
    lang: 'php',
    code: `<?php
use function Lacus\\BrUtils\\Cpf\\{cpf_fmt, cpf_val};
use function Lacus\\BrUtils\\Cnpj\\cnpj_gen;

cpf_val('111.444.777-35');             // true
cpf_fmt('11144477735', hidden: true);  // '111.***.***-**'
cnpj_gen(format: true);                // e.g. '1G.JTR.3J3/XSSA-96'`,
  },
  {
    label: 'Python',
    lang: 'python',
    code: `from br_utils.cpf import cpf_fmt, cpf_val
from br_utils.cnpj import cnpj_gen

cpf_val('111.444.777-35')            # True
cpf_fmt('11144477735', hidden=True)  # '111.***.***-**'
cnpj_gen(format=True)                # e.g. '1G.JTR.3J3/XSSA-96'`,
  },
  {
    label: 'Ruby',
    lang: 'ruby',
    code: `require 'br-utilities'

CpfVal.cpf_val('111.444.777-35')             # => true
CpfFmt.cpf_fmt('11144477735', hidden: true)  # => "111.***.***-**"
CnpjGen.cnpj_gen(format: true)               # => e.g. "1G.JTR.3J3/XSSA-96"`,
  },
];

export const INSTALL_COMMANDS = [
  { id: 'js', label: 'JavaScript', cmd: 'npm install br-utils' },
  { id: 'php', label: 'PHP', cmd: 'composer require lacus/br-utils' },
  { id: 'python', label: 'Python', cmd: 'pip install br-utilities' },
  { id: 'ruby', label: 'Ruby', cmd: 'gem install br-utilities' },
];
