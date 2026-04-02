import os, json
base = r"e:\bmad-project"
files = {
  "README.md": "# SpendSmart\n\n## Overview\nSpendSmart is a personal finance web application (MVP)...\n",
}
# create minimal to verify 
for path, content in files.items():
    full= os.path.join(base, path.replace('/', os.sep))
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full,'w',encoding='utf-8') as f:
        f.write(content)
print('done')
