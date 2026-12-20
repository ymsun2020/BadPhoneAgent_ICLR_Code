import logging
import sys
from pathlib import Path

# Default format
DEFAULT_FORMAT = "%(asctime)s | %(levelname)s | %(name)s | %(message)s"
DATE_FORMAT = "%H:%M:%S"

_configured = False
_file_handler_paths: set[str] = set()


def configure_logging(
    level: int = logging.DEBUG,
    format_str: str = DEFAULT_FORMAT,
    date_format: str = DATE_FORMAT,
    quiet: bool = False,
) -> None:
    """
    Configure global logging.
    
    Args:
        level: Logging level (e.g. logging.INFO)
        format_str: Log message format
        date_format: Date format
        quiet: If True, set level to WARNING (overrides level arg)
    """
    global _configured
    if _configured:
        return

    if quiet:
        level = logging.WARNING

    handler = logging.StreamHandler(sys.stdout)
    handler.setFormatter(logging.Formatter(format_str, datefmt=date_format))
    
    root = logging.getLogger("bench_env")
    root.setLevel(level)
    root.addHandler(handler)
    root.propagate = False  # Don't propagate to root logger if it has other handlers
    
    _configured = True


def add_log_file(log_path: str | Path) -> None:
    """Attach a file handler to bench_env root logger.

    Safe to call multiple times; duplicate paths are ignored.
    """
    p = str(Path(log_path).expanduser().resolve())
    if p in _file_handler_paths:
        return

    root = logging.getLogger("bench_env")
    # Keep format consistent with console output.
    handler = logging.FileHandler(p, encoding="utf-8")
    handler.setFormatter(logging.Formatter(DEFAULT_FORMAT, datefmt=DATE_FORMAT))
    root.addHandler(handler)
    _file_handler_paths.add(p)


def get_logger(name: str | None = None) -> logging.Logger:
    """
    Get a logger instance.

    - If `name` is None/empty: returns `bench_env` logger.
    - If `name` is provided: uses it as-is (typically pass `__name__`).
    """
    if not name:
        return logging.getLogger("bench_env")
    return logging.getLogger(name)
