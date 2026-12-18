import logging
import logging.config


def configure_logging(log_level: str = "INFO") -> None:
    """Configure application-wide logging."""

    logging_config = {
        "version": 1,
        "disable_existing_loggers": False,
        "formatters": {
            "standard": {
                "format": (
                    "%(asctime)s | %(levelname)s | "
                    "%(name)s | %(message)s"
                )
            }
        },
        "handlers": {
            "console": {
                "class": "logging.StreamHandler",
                "formatter": "standard",
            }
        },
        "root": {
            "handlers": ["console"],
            "level": log_level.upper(),
        },
    }

    logging.config.dictConfig(logging_config)

    logging.getLogger(__name__).info(
        "Logging initialized at %s level",
        log_level.upper(),
    )