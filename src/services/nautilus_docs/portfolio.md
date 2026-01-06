

# Portfolio

The portfolio subpackage provides portfolio management functionality.

## Class: Portfolio

Bases: [`PortfolioFacade`](#nautilus_trader.portfolio.base.PortfolioFacade)

Portfolio(MessageBus msgbus, CacheFacade cache, Clock clock, config: PortfolioConfig | None = None) -> None

Provides a trading portfolio.

Currently there is a limitation of one account per `ExecutionClient` instance.

*   **Parameters:**
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the engine.
    *   **cache** ([_CacheFacade_](/docs/latest/api_reference/cache#nautilus_trader.cache.base.CacheFacade)) – The read-only cache for the portfolio.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the portfolio.
    *   **config** (_PortfolioConfig_) – The configuration for the instance.
*   **Raises:** **TypeError** – If config is not of type PortfolioConfig.

#### account(self, Venue venue) → Account

Return the account for the given venue (if found).

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the account.
*   **Return type:** Account or `None`

#### balances\_locked(self, Venue venue) → dict

Return the balances locked for the given venue (if found).

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the margin.
*   **Return type:** dict\[Currency, Money\] or `None`

#### dispose(self) → None

Dispose of the portfolio.

All stateful fields are reset to their initial value.

#### initialize\_orders(self) → void

Initialize the portfolios orders.

Performs all account calculations for the current orders state.

#### initialize\_positions(self) → void

Initialize the portfolios positions.

Performs all account calculations for the current position state.

#### is\_completely\_flat(self) → bool

Return a value indicating whether the portfolio is completely flat.

*   **Returns:** True if net flat across all instruments, else False.
*   **Return type:** bool

#### is\_flat(self, InstrumentId instrument\_id) → bool

Return a value indicating whether the portfolio is flat for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument query filter.
*   **Returns:** True if net flat, else False.
*   **Return type:** bool

#### is\_net\_long(self, InstrumentId instrument\_id) → bool

Return a value indicating whether the portfolio is net long the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the query.
*   **Returns:** True if net long, else False.
*   **Return type:** bool

#### is\_net\_short(self, InstrumentId instrument\_id) → bool

Return a value indicating whether the portfolio is net short the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the query.
*   **Returns:** True if net short, else False.
*   **Return type:** bool

#### margins\_init(self, Venue venue) → dict

Return the initial (order) margins for the given venue (if found).

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the margin.
*   **Return type:** dict\[Currency, Money\] or `None`

#### margins\_maint(self, Venue venue) → dict

Return the maintenance (position) margins for the given venue (if found).

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the margin.
*   **Return type:** dict\[Currency, Money\] or `None`

#### net\_exposure(self, InstrumentId instrument\_id, Price price=None) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return the net exposure for the given instrument (if found).

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the calculation.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The reference price for the calculation. This could be the last, mid, bid, ask, a mark-to-market price, or any other suitably representative value.
*   **Return type:** Money or `None`

#### net\_exposures(self, Venue venue) → dict

Return the net exposures for the given venue (if found).

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the market value.
*   **Return type:** dict\[Currency, Money\] or `None`

#### net\_position(self, InstrumentId instrument\_id)

Return the total net position for the given instrument ID. If no positions for instrument\_id then will return Decimal(‘0’).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the query.
*   **Return type:** Decimal

#### on\_order\_event(self, OrderEvent event) → void

Actions to be performed on receiving an order event.

*   **Parameters:** **event** ([_OrderEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)) – The event received.

#### on\_position\_event(self, PositionEvent event) → void

Actions to be performed on receiving a position event.

*   **Parameters:** **event** ([_PositionEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.PositionEvent)) – The event received.

#### realized\_pnl(self, InstrumentId instrument\_id) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return the realized PnL for the given instrument ID (if found).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the realized PnL.
*   **Return type:** Money or `None`

#### realized\_pnls(self, Venue venue) → dict

Return the realized PnLs for the given venue (if found).

If no positions exist for the venue or if any lookups fail internally, an empty dictionary is returned.

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the realized PnLs.
*   **Return type:** dict\[[Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency), [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### reset(self) → None

Reset the portfolio.

All stateful fields are reset to their initial value.

#### set\_specific\_venue(self, Venue venue) → void

Set a specific venue for the portfolio.

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The specific venue to set.

#### set\_use\_mark\_prices(self, bool value) → void

Set the use\_mark\_prices setting with the given value.

*   **Parameters:** **value** (_bool_) – The value to set.

#### set\_use\_mark\_xrates(self, bool value) → void

Set the use\_mark\_xrates setting with the given value.

*   **Parameters:** **value** (_bool_) – The value to set.

#### total\_pnl(self, InstrumentId instrument\_id, Price price=None) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return the total PnL for the given instrument ID (if found).

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the total PnL.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The reference price for the calculation. This could be the last, mid, bid, ask, a mark-to-market price, or any other suitably representative value.
*   **Return type:** Money or `None`

#### total\_pnls(self, Venue venue) → dict

Return the total PnLs for the given venue (if found).

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the total PnLs.
*   **Return type:** dict\[[Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency), [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### unrealized\_pnl(self, InstrumentId instrument\_id, Price price=None) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return the unrealized PnL for the given instrument ID (if found).

*   If price is provided, a fresh calculation is performed without using or updating the cache.
*   If price is omitted, the method returns the cached PnL if available, or computes and caches it if not.

Returns None if the calculation fails (e.g., the account or instrument cannot be found), or zero-valued Money if no positions are open. Otherwise, it returns a Money object (usually in the account’s base currency or the instrument’s settlement currency).

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the unrealized PnL.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The reference price for the calculation. This could be the last, mid, bid, ask, a mark-to-market price, or any other suitably representative value.
*   **Returns:** The unrealized PnL or None if the calculation cannot be performed.
*   **Return type:** Money or `None`

#### unrealized\_pnls(self, Venue venue) → dict

Return the unrealized PnLs for the given venue (if found).

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the unrealized PnLs.
*   **Return type:** dict\[[Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency), [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### update\_account(self, AccountState event) → void

Apply the given account state.

*   **Parameters:** **event** ([_AccountState_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.AccountState)) – The account state to apply.

#### update\_bar(self, Bar bar) → void

Update the portfolio with the given bar.

Clears the cached unrealized PnL for the associated instrument, and performs any initialization calculations which may have been pending an update.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar to update with.

#### update\_mark\_price(self, mark\_price) → void

TBD

#### update\_order(self, OrderEvent event) → void

Update the portfolio with the given order.

*   **Parameters:** **event** ([_OrderEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)) – The event to update with.

#### update\_position(self, PositionEvent event) → void

Update the portfolio with the given position event.

*   **Parameters:** **event** ([_PositionEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.PositionEvent)) – The event to update with.

#### update\_quote\_tick(self, QuoteTick tick) → void

Update the portfolio with the given quote tick.

Clears the cached unrealized PnL for the associated instrument, and performs any initialization calculations which may have been pending an update.

*   **Parameters:** **quote\_tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The quote tick to update with.

## Class: PortfolioFacade

Bases: `object`

Provides a read-only facade for a Portfolio.

#### account(self, Venue venue) → Account

Abstract method (implement in subclass).

#### analyzer

The portfolios analyzer.

*   **Returns:** PortfolioAnalyzer

#### balances\_locked(self, Venue venue) → dict

Abstract method (implement in subclass).

#### initialized

If the portfolio is initialized.

*   **Returns:** bool

#### is\_completely\_flat(self) → bool

Abstract method (implement in subclass).

#### is\_flat(self, InstrumentId instrument\_id) → bool

Abstract method (implement in subclass).

#### is\_net\_long(self, InstrumentId instrument\_id) → bool

Abstract method (implement in subclass).

#### is\_net\_short(self, InstrumentId instrument\_id) → bool

Abstract method (implement in subclass).

#### margins\_init(self, Venue venue) → dict

Abstract method (implement in subclass).

#### margins\_maint(self, Venue venue) → dict

Abstract method (implement in subclass).

#### net\_exposure(self, InstrumentId instrument\_id, Price price=None) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Abstract method (implement in subclass).

#### net\_exposures(self, Venue venue) → dict

Abstract method (implement in subclass).

#### net\_position(self, InstrumentId instrument\_id)

Abstract method (implement in subclass).

#### realized\_pnl(self, InstrumentId instrument\_id) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Abstract method (implement in subclass).

#### realized\_pnls(self, Venue venue) → dict

Abstract method (implement in subclass).

#### total\_pnl(self, InstrumentId instrument\_id, Price price=None) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Abstract method (implement in subclass).

#### total\_pnls(self, Venue venue) → dict

Abstract method (implement in subclass).

#### unrealized\_pnl(self, InstrumentId instrument\_id, Price price=None) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Abstract method (implement in subclass).

#### unrealized\_pnls(self, Venue venue) → dict

Abstract method (implement in subclass).

The Portfolio facilitates the management of trading operations.

The intended use case is for a single `Portfolio` instance per running system, a fleet of trading strategies will organize around a portfolio with the help of the Trader\` class.

The portfolio can satisfy queries for account information, margin balances, total risk exposures and total net positions.

## Class: Portfolio

Bases: [`PortfolioFacade`](#nautilus_trader.portfolio.base.PortfolioFacade)

Portfolio(MessageBus msgbus, CacheFacade cache, Clock clock, config: PortfolioConfig | None = None) -> None

Provides a trading portfolio.

Currently there is a limitation of one account per `ExecutionClient` instance.

*   **Parameters:**
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the engine.
    *   **cache** ([_CacheFacade_](/docs/latest/api_reference/cache#nautilus_trader.cache.base.CacheFacade)) – The read-only cache for the portfolio.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the portfolio.
    *   **config** (_PortfolioConfig_) – The configuration for the instance.
*   **Raises:** **TypeError** – If config is not of type PortfolioConfig.

#### account(self, Venue venue) → Account

Return the account for the given venue (if found).

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the account.
*   **Return type:** Account or `None`

#### analyzer

The portfolios analyzer.

*   **Returns:** PortfolioAnalyzer

#### balances\_locked(self, Venue venue) → dict

Return the balances locked for the given venue (if found).

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the margin.
*   **Return type:** dict\[Currency, Money\] or `None`

#### dispose(self) → None

Dispose of the portfolio.

All stateful fields are reset to their initial value.

#### initialize\_orders(self) → void

Initialize the portfolios orders.

Performs all account calculations for the current orders state.

#### initialize\_positions(self) → void

Initialize the portfolios positions.

Performs all account calculations for the current position state.

#### initialized

If the portfolio is initialized.

*   **Returns:** bool

#### is\_completely\_flat(self) → bool

Return a value indicating whether the portfolio is completely flat.

*   **Returns:** True if net flat across all instruments, else False.
*   **Return type:** bool

#### is\_flat(self, InstrumentId instrument\_id) → bool

Return a value indicating whether the portfolio is flat for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument query filter.
*   **Returns:** True if net flat, else False.
*   **Return type:** bool

#### is\_net\_long(self, InstrumentId instrument\_id) → bool

Return a value indicating whether the portfolio is net long the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the query.
*   **Returns:** True if net long, else False.
*   **Return type:** bool

#### is\_net\_short(self, InstrumentId instrument\_id) → bool

Return a value indicating whether the portfolio is net short the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the query.
*   **Returns:** True if net short, else False.
*   **Return type:** bool

#### margins\_init(self, Venue venue) → dict

Return the initial (order) margins for the given venue (if found).

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the margin.
*   **Return type:** dict\[Currency, Money\] or `None`

#### margins\_maint(self, Venue venue) → dict

Return the maintenance (position) margins for the given venue (if found).

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the margin.
*   **Return type:** dict\[Currency, Money\] or `None`

#### net\_exposure(self, InstrumentId instrument\_id, Price price=None) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return the net exposure for the given instrument (if found).

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the calculation.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The reference price for the calculation. This could be the last, mid, bid, ask, a mark-to-market price, or any other suitably representative value.
*   **Return type:** Money or `None`

#### net\_exposures(self, Venue venue) → dict

Return the net exposures for the given venue (if found).

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the market value.
*   **Return type:** dict\[Currency, Money\] or `None`

#### net\_position(self, InstrumentId instrument\_id)

Return the total net position for the given instrument ID. If no positions for instrument\_id then will return Decimal(‘0’).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the query.
*   **Return type:** Decimal

#### on\_order\_event(self, OrderEvent event) → void

Actions to be performed on receiving an order event.

*   **Parameters:** **event** ([_OrderEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)) – The event received.

#### on\_position\_event(self, PositionEvent event) → void

Actions to be performed on receiving a position event.

*   **Parameters:** **event** ([_PositionEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.PositionEvent)) – The event received.

#### realized\_pnl(self, InstrumentId instrument\_id) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return the realized PnL for the given instrument ID (if found).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the realized PnL.
*   **Return type:** Money or `None`

#### realized\_pnls(self, Venue venue) → dict

Return the realized PnLs for the given venue (if found).

If no positions exist for the venue or if any lookups fail internally, an empty dictionary is returned.

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the realized PnLs.
*   **Return type:** dict\[[Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency), [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### reset(self) → None

Reset the portfolio.

All stateful fields are reset to their initial value.

#### set\_specific\_venue(self, Venue venue) → void

Set a specific venue for the portfolio.

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The specific venue to set.

#### set\_use\_mark\_prices(self, bool value) → void

Set the use\_mark\_prices setting with the given value.

*   **Parameters:** **value** (_bool_) – The value to set.

#### set\_use\_mark\_xrates(self, bool value) → void

Set the use\_mark\_xrates setting with the given value.

*   **Parameters:** **value** (_bool_) – The value to set.

#### total\_pnl(self, InstrumentId instrument\_id, Price price=None) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return the total PnL for the given instrument ID (if found).

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the total PnL.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The reference price for the calculation. This could be the last, mid, bid, ask, a mark-to-market price, or any other suitably representative value.
*   **Return type:** Money or `None`

#### total\_pnls(self, Venue venue) → dict

Return the total PnLs for the given venue (if found).

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the total PnLs.
*   **Return type:** dict\[[Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency), [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### unrealized\_pnl(self, InstrumentId instrument\_id, Price price=None) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return the unrealized PnL for the given instrument ID (if found).

*   If price is provided, a fresh calculation is performed without using or updating the cache.
*   If price is omitted, the method returns the cached PnL if available, or computes and caches it if not.

Returns None if the calculation fails (e.g., the account or instrument cannot be found), or zero-valued Money if no positions are open. Otherwise, it returns a Money object (usually in the account’s base currency or the instrument’s settlement currency).

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the unrealized PnL.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The reference price for the calculation. This could be the last, mid, bid, ask, a mark-to-market price, or any other suitably representative value.
*   **Returns:** The unrealized PnL or None if the calculation cannot be performed.
*   **Return type:** Money or `None`

#### unrealized\_pnls(self, Venue venue) → dict

Return the unrealized PnLs for the given venue (if found).

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the unrealized PnLs.
*   **Return type:** dict\[[Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency), [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### update\_account(self, AccountState event) → void

Apply the given account state.

*   **Parameters:** **event** ([_AccountState_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.AccountState)) – The account state to apply.

#### update\_bar(self, Bar bar) → void

Update the portfolio with the given bar.

Clears the cached unrealized PnL for the associated instrument, and performs any initialization calculations which may have been pending an update.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar to update with.

#### update\_mark\_price(self, mark\_price) → void

TBD

#### update\_order(self, OrderEvent event) → void

Update the portfolio with the given order.

*   **Parameters:** **event** ([_OrderEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)) – The event to update with.

#### update\_position(self, PositionEvent event) → void

Update the portfolio with the given position event.

*   **Parameters:** **event** ([_PositionEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.PositionEvent)) – The event to update with.

#### update\_quote\_tick(self, QuoteTick tick) → void

Update the portfolio with the given quote tick.

Clears the cached unrealized PnL for the associated instrument, and performs any initialization calculations which may have been pending an update.

*   **Parameters:** **quote\_tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The quote tick to update with.

## Class: PortfolioFacade

Bases: `object`

Provides a read-only facade for a Portfolio.

#### account(self, Venue venue) → Account

Abstract method (implement in subclass).

#### analyzer

The portfolios analyzer.

*   **Returns:** PortfolioAnalyzer

#### balances\_locked(self, Venue venue) → dict

Abstract method (implement in subclass).

#### initialized

If the portfolio is initialized.

*   **Returns:** bool

#### is\_completely\_flat(self) → bool

Abstract method (implement in subclass).

#### is\_flat(self, InstrumentId instrument\_id) → bool

Abstract method (implement in subclass).

#### is\_net\_long(self, InstrumentId instrument\_id) → bool

Abstract method (implement in subclass).

#### is\_net\_short(self, InstrumentId instrument\_id) → bool

Abstract method (implement in subclass).

#### margins\_init(self, Venue venue) → dict

Abstract method (implement in subclass).

#### margins\_maint(self, Venue venue) → dict

Abstract method (implement in subclass).

#### net\_exposure(self, InstrumentId instrument\_id, Price price=None) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Abstract method (implement in subclass).

#### net\_exposures(self, Venue venue) → dict

Abstract method (implement in subclass).

#### net\_position(self, InstrumentId instrument\_id)

Abstract method (implement in subclass).

#### realized\_pnl(self, InstrumentId instrument\_id) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Abstract method (implement in subclass).

#### realized\_pnls(self, Venue venue) → dict

Abstract method (implement in subclass).

#### total\_pnl(self, InstrumentId instrument\_id, Price price=None) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Abstract method (implement in subclass).

#### total\_pnls(self, Venue venue) → dict

Abstract method (implement in subclass).

#### unrealized\_pnl(self, InstrumentId instrument\_id, Price price=None) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Abstract method (implement in subclass).

#### unrealized\_pnls(self, Venue venue) → dict

Abstract method (implement in subclass).

---

