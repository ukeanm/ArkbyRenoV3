import importlib.util
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

spec = importlib.util.spec_from_file_location('siteground_publish', Path(__file__).parents[1] / 'scripts/publish-siteground.py')
publisher = importlib.util.module_from_spec(spec)
spec.loader.exec_module(publisher)

class WithdrawnPageTests(unittest.TestCase):
    def test_withdrawn_flexa_is_backed_up_and_removed_without_deleting_host_files(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            live, staged, backup = [root / name for name in ('live', 'staged', 'backup')]
            for directory in (live, staged):
                directory.mkdir()
                (directory / 'index.html').write_text('Home')
            (live / 'product-flexa.html').write_text('Old Flexa page')
            (live / 'host-only.txt').write_text('Preserve')
            with patch.object(publisher.subprocess, 'run'):
                publisher.publish(live, staged, backup)
            self.assertFalse((live / 'product-flexa.html').exists())
            self.assertEqual((backup / 'product-flexa.html').read_text(), 'Old Flexa page')
            self.assertEqual((live / 'host-only.txt').read_text(), 'Preserve')

    def test_explicitly_reintroduced_flexa_is_not_retired(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            live, staged, backup = [root / name for name in ('live', 'staged', 'backup')]
            for directory in (live, staged):
                directory.mkdir()
                (directory / 'index.html').write_text('Home')
                (directory / 'product-flexa.html').write_text('Reviewed replacement')
            with patch.object(publisher.subprocess, 'run'):
                publisher.publish(live, staged, backup)
            self.assertEqual((live / 'product-flexa.html').read_text(), 'Reviewed replacement')
