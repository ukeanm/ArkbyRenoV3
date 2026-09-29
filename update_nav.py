import os
import re

dir_path = '.'
html_files = [f for f in os.listdir(dir_path) if f.endswith('.html')]

# We'll use a regex that matches the entire <li> containing navContact
# and appends the new <li> right after it, keeping the exact indentation.
pattern = re.compile(r'(\s*)(<li[^>]*>.*?data-key="navContact".*?</li>)')

for file in html_files:
    file_path = os.path.join(dir_path, file)
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Check if Media Hub already exists to avoid duplication
    if 'data-key="navMediaHub"' in content:
        continue
    
    # Media Hub is hidden on all pages, so we do not append it.
    new_content = content
    
    if new_content != content:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {file}")
