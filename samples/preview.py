from dataclasses import dataclass


@dataclass
class ThemeToken:
    name: str
    hex_value: str
    active: bool = True


def describe_token(token: ThemeToken) -> str:
    if not token.active:
        return "inactive token"
    return f"{token.name}: {token.hex_value}"


accent = ThemeToken("akane", "#ff304d")
print(describe_token(accent))
