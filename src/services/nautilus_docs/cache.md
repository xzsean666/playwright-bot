

# Cache

The cache subpackage provides common caching infrastructure.

A running Nautilus system generally uses a single centralized cache which can be accessed by many components.

## Class: Cache

Bases: [`CacheFacade`](#nautilus_trader.cache.base.CacheFacade)

Cache(CacheDatabaseFacade database: CacheDatabaseFacade | None = None, config: CacheConfig | None = None) -> None

Provides a common object cache for market and execution related data.

*   **Parameters:**
    *   **database** (_CacheDatabaseFacade_ _,_ _optional_) – The database adapter for the cache. If `None` then will bypass persistence.
    *   **config** ([_CacheConfig_](/docs/latest/api_reference/config#nautilus_trader.cache.config.CacheConfig) _,_ _optional_) – The cache configuration.
*   **Raises:** **TypeError** – If config is not of type CacheConfig.

#### account(self, AccountId account\_id) → Account

Return the account matching the given ID (if found).

*   **Parameters:** **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID.
*   **Return type:** Account or `None`

#### account\_for\_venue(self, Venue venue) → Account

Return the account matching the given client ID (if found).

If unique\_venue is set, it will be used instead of the provided venue.

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the account.
*   **Return type:** Account or `None`

#### account\_id(self, Venue venue) → [AccountId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)

Return the account ID for the given venue (if found).

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the account ID.
*   **Return type:** AccountId or `None`

#### accounts(self) → list

Return all accounts in the cache.

*   **Return type:** list\[Account\]

#### actor\_ids(self) → set

Return all actor IDs.

*   **Return type:** set\[[ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)\]

#### add(self, str key, bytes value) → void

Add the given general object value to the cache.

The cache is agnostic to what the object actually is (and how it may be serialized), offering maximum flexibility.

*   **Parameters:**
    *   **key** (_str_) – The cache key for the object.
    *   **value** (_bytes_) – The object value to write.

#### add\_account(self, Account account) → void

Add the given account to the cache.

*   **Parameters:** **account** (_Account_) – The account to add.
*   **Raises:** **ValueError** – If account\_id is already contained in the cache.

#### add\_bar(self, Bar bar) → void

Add the given bar to the cache.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar to add.

#### add\_bars(self, list bars) → void

Add the given bars to the cache.

*   **Parameters:** **bars** (_list_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_) – The bars to add.

#### add\_currency(self, Currency currency) → void

Add the given currency to the cache.

*   **Parameters:** **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency to add.

#### add\_funding\_rate(self, FundingRateUpdate funding\_rate) → void

Add the given funding rate update to the cache.

*   **Parameters:** **funding\_rate** ([_FundingRateUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.FundingRateUpdate)) – The funding rate update to add.

#### add\_greeks(self, greeks) → void

Add greeks to the cache.

*   **Parameters:** **greeks** (_GreeksData_) – The greeks to add.

#### add\_index\_price(self, IndexPriceUpdate index\_price) → void

Add the given index price update to the cache.

*   **Parameters:** **index\_price** ([_IndexPriceUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.IndexPriceUpdate)) – The index price update to add.

#### add\_instrument(self, Instrument instrument) → void

Add the given instrument to the cache.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument to add.

#### add\_mark\_price(self, MarkPriceUpdate mark\_price) → void

Add the given mark price update to the cache.

*   **Parameters:** **mark\_price** ([_MarkPriceUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.MarkPriceUpdate)) – The mark price update to add.

#### add\_order(self, Order order, PositionId position\_id=None, ClientId client\_id=None, bool overwrite=False) → void

Add the given order to the cache indexed with the given position ID.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to add.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId) _,_ _optional_) – The position ID to index for the order.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The execution client ID for order routing.
    *   **overwrite** (_bool_ _,_ _default False_) – If the added order should ‘overwrite’ any existing order and replace it in the cache. This is currently used for emulated orders which are being released and transformed into another type.
*   **Raises:** **ValueError** – If order.client\_order\_id is already contained in the cache.

#### add\_order\_book(self, OrderBook order\_book) → void

Add the given order book to the cache.

*   **Parameters:** **order\_book** ([_OrderBook_](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)) – The order book to add.

#### add\_order\_list(self, OrderList order\_list) → void

Add the given order list to the cache.

*   **Parameters:** **order\_list** ([_OrderList_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.OrderList)) – The order\_list to add.
*   **Raises:** **ValueError** – If order\_list.id is already contained in the cache.

#### add\_own\_order\_book(self, own\_order\_book) → void

Add the given own order book to the cache.

*   **Parameters:** **own\_order\_book** (_nautilus\_pyo3.OwnOrderBook_) – The own order book to add.

#### add\_position(self, Position position, OmsType oms\_type) → void

Add the given position to the cache.

*   **Parameters:**
    *   **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position)) – The position to add.
    *   **oms\_type** (_OmsType_) – The order management system type for the position.
*   **Raises:** **ValueError** – If oms\_type is `HEDGING` and a virtual position.id is already contained in the cache.

#### add\_position\_id(self, PositionId position\_id, Venue venue, ClientOrderId client\_order\_id, StrategyId strategy\_id) → void

Index the given position ID with the other given IDs.

*   **Parameters:**
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID to index.
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue ID to index with the position ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to index with the position ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID to index with the position ID.

#### add\_quote\_tick(self, QuoteTick tick) → void

Add the given quote tick to the cache.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick to add.

#### add\_quote\_ticks(self, list ticks) → void

Add the given quotes to the cache.

*   **Parameters:** **ticks** (_list_ _\[_[_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick) _\]_) – The ticks to add.

#### add\_synthetic(self, SyntheticInstrument synthetic) → void

Add the given synthetic instrument to the cache.

*   **Parameters:** **synthetic** ([_SyntheticInstrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)) – The synthetic instrument to add.

#### add\_trade\_tick(self, TradeTick tick) → void

Add the given trade tick to the cache.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick to add.

#### add\_trade\_ticks(self, list ticks) → void

Add the given trades to the cache.

*   **Parameters:** **ticks** (_list_ _\[_[_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick) _\]_) – The ticks to add.

#### add\_venue\_order\_id(self, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id, bool overwrite=False) → void

Index the given client order ID with the given venue order ID.

*   **Parameters:**
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to index.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID to index.
    *   **overwrite** (_bool_ _,_ _default False_) – If the venue order ID will ‘overwrite’ any existing indexing and replace it in the cache. This is currently used for updated orders where the venue order ID may change.
*   **Raises:** **ValueError** – If overwrite is False and the client\_order\_id is already indexed with a different venue\_order\_id.

#### add\_yield\_curve(self, yield\_curve) → void

Add a yield curve to the cache.

*   **Parameters:** **yield\_curve** (_YieldCurveData_) – The yield curve to add.

#### audit\_own\_order\_books(self) → void

Audit all own order books against open and inflight order indexes.

Ensures closed orders are removed from own order books. This includes both orders tracked in \_index\_orders\_open (ACCEPTED, TRIGGERED, PENDING\_\*, PARTIALLY\_FILLED) and \_index\_orders\_inflight (INITIALIZED, SUBMITTED) to prevent false positives during venue latency windows.

Logs all failures as errors.

#### bar(self, BarType bar\_type, int index=0) → [Bar](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)

Return the bar for the given bar type at the given index (if found).

Last bar if no index specified.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type to get.
    *   **index** (_int_ _,_ _optional_) – The index for the bar to get.
*   **Returns:** If no bars or no bar at index then returns `None`.
*   **Return type:** Bar or `None`

#### bar\_capacity

The caches bar capacity.

*   **Returns:** int

#### bar\_count(self, BarType bar\_type) → int

The count of bars for the given bar type.

*   **Parameters:** **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type to count.
*   **Return type:** int

#### bar\_types(self, InstrumentId instrument\_id=None, price\_type=None, aggregation\_source=None) → list

Return all bar types with the given query filters.

If a filter parameter is `None`, then no filtering occurs for that parameter.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **price\_type** (_PriceType_ _,_ _optional_) – The price type query filter.
    *   **aggregation\_source** (_AggregationSource_ _,_ _optional_) – The aggregation source query filter.
*   **Return type:** list\[[BarType](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)\]

#### bars(self, BarType bar\_type) → list

Return bars for the given bar type.

*   **Parameters:** **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for bars to get.
*   **Return type:** list\[[Bar](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)\]

#### book\_update\_count(self, InstrumentId instrument\_id) → int

The count of order book updates for the given instrument ID.

Will return zero if there is no book for the instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the book.
*   **Return type:** int

#### build\_index(self) → void

Build the cache index from objects currently held in memory.

#### cache\_accounts(self) → void

Clear the current accounts cache and load accounts from the cache database.

#### cache\_all(self) → void

Clears and loads the currencies, instruments, synthetics, accounts, orders, and positions. from the cache database.

#### cache\_currencies(self) → void

Clear the current currencies cache and load currencies from the cache database.

#### cache\_general(self) → void

Clear the current general cache and load the general objects from the cache database.

#### cache\_instruments(self) → void

Clear the current instruments cache and load instruments from the cache database.

#### cache\_order\_lists(self) → void

Clear the current order lists cache and load order lists using cached orders.

#### cache\_orders(self) → void

Clear the current orders cache and load orders from the cache database.

#### cache\_positions(self) → void

Clear the current positions cache and load positions from the cache database.

#### cache\_synthetics(self) → void

Clear the current synthetic instruments cache and load synthetic instruments from the cache database.

#### calculate\_unrealized\_pnl(self, Position position) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### check\_integrity(self) → bool

Check integrity of data within the cache.

All data should be loaded from the database prior to this call. If an error is found then a log error message will also be produced.

*   **Returns:** True if checks pass, else False.
*   **Return type:** bool

#### check\_residuals(self) → bool

Check for any residual open state and log warnings if any are found.

‘Open state’ is considered to be open orders and open positions.

*   **Returns:** True if residuals exist, else False.
*   **Return type:** bool

#### clear\_index(self) → void

#### clear\_mark\_xrate(self, Currency from\_currency, Currency to\_currency) → void

Clear the exchange rate based on mark price.

*   **Parameters:**
    *   **from\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The base currency for the exchange rate to clear.
    *   **to\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The quote currency for the exchange rate to clear.

#### clear\_mark\_xrates(self) → void

Clear the exchange rates based on mark price.

#### client\_id(self, ClientOrderId client\_order\_id) → [ClientId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)

Return the specific execution client ID matching the given client order ID (if found).

*   **Return type:** ClientId or `None`

#### client\_order\_id(self, VenueOrderId venue\_order\_id) → [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)

Return the client order ID matching the given venue order ID (if found).

*   **Parameters:** **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue assigned order ID.
*   **Return type:** ClientOrderId or `None`

#### client\_order\_ids(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Return all client order IDs with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
*   **Return type:** set\[[ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)\]

#### client\_order\_ids\_closed(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Return all closed client order IDs with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
*   **Return type:** set\[[ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)\]

#### client\_order\_ids\_emulated(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Return all emulated client order IDs with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
*   **Return type:** set\[[ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)\]

#### client\_order\_ids\_inflight(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Return all in-flight client order IDs with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
*   **Return type:** set\[[ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)\]

#### client\_order\_ids\_open(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Return all open client order IDs with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
*   **Return type:** set\[[ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)\]

#### delete\_actor(self, Actor actor) → void

Delete the given actor from the cache.

*   **Parameters:** **actor** ([_Actor_](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) – The actor to deregister.
*   **Raises:** **ValueError** – If actor is not contained in the actors index.

#### delete\_strategy(self, Strategy strategy) → void

Delete the given strategy from the cache.

*   **Parameters:** **strategy** ([_Strategy_](/docs/latest/api_reference/trading#nautilus_trader.trading.Strategy)) – The strategy to deregister.
*   **Raises:** **ValueError** – If strategy is not contained in the strategies index.

#### dispose(self) → void

Dispose of the cache which will close any underlying database adapter.

#### exec\_algorithm\_ids(self) → set

Return all execution algorithm IDs.

*   **Return type:** set\[[ExecAlgorithmId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId)\]

#### exec\_spawn\_total\_filled\_qty(self, ClientOrderId exec\_spawn\_id, bool active\_only=False) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Return the total filled quantity for the given execution spawn ID (if found).

If no execution spawn ID matches then returns `None`.

*   **Parameters:**
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The execution algorithm spawning primary (original) client order ID.
    *   **active\_only** (_bool_ _,_ _default False_) – The flag to filter for active execution spawn orders only.
*   **Return type:** Quantity or `None`

#### exec\_spawn\_total\_leaves\_qty(self, ClientOrderId exec\_spawn\_id, bool active\_only=False) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Return the total leaves quantity for the given execution spawn ID (if found).

If no execution spawn ID matches then returns `None`.

*   **Parameters:**
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The execution algorithm spawning primary (original) client order ID.
    *   **active\_only** (_bool_ _,_ _default False_) – The flag to filter for active execution spawn orders only.
*   **Return type:** Quantity or `None`

#### exec\_spawn\_total\_quantity(self, ClientOrderId exec\_spawn\_id, bool active\_only=False) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Return the total quantity for the given execution spawn ID (if found).

If no execution spawn ID matches then returns `None`.

*   **Parameters:**
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The execution algorithm spawning primary (original) client order ID.
    *   **active\_only** (_bool_ _,_ _default False_) – The flag to filter for active execution spawn orders only.
*   **Return type:** Quantity or `None`

#### flush\_db(self) → void

Flush the caches database which permanently removes all persisted data.

#### WARNING

Permanent data loss.

#### force\_remove\_from\_own\_order\_book(self, ClientOrderId client\_order\_id) → void

Force removal of an order from own order books and clean up all indexes.

This method is used when order.apply() fails and we need to ensure terminal orders are properly cleaned up from own books and all relevant indexes. Replicates the index cleanup that update\_order performs for closed orders.

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to remove.

#### funding\_rate(self, InstrumentId instrument\_id) → [FundingRateUpdate](/docs/latest/api_reference/model/data#nautilus_trader.model.data.FundingRateUpdate)

Return the funding rate for the given instrument ID (if found).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the funding rate to get.
*   **Returns:** If no funding rate then returns `None`.
*   **Return type:** FundingRateUpdate or `None`

#### get(self, str key) → bytes

Return the general object for the given key.

The cache is agnostic to what the object actually is (and how it may be serialized), offering maximum flexibility.

*   **Parameters:** **key** (_str_) – The cache key for the object.
*   **Return type:** bytes or `None`

#### get\_mark\_xrate(self, Currency from\_currency, Currency to\_currency)

Return the exchange rate based on mark price.

Will return `None` if an exchange rate has not been set.

*   **Parameters:**
    *   **from\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency to convert from.
    *   **to\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency to convert to.
*   **Return type:** float or `None`

#### get\_xrate(self, Venue venue, Currency from\_currency, Currency to\_currency, PriceType price\_type=PriceType.MID)

Return the calculated exchange rate.

If the exchange rate cannot be calculated then returns `None`.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the exchange rate.
    *   **from\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency to convert from.
    *   **to\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency to convert to.
    *   **price\_type** (_PriceType_) – The price type for the exchange rate.
*   **Return type:** float or `None`
*   **Raises:** **ValueError** – If price\_type is `LAST` or `MARK`.

#### greeks(self, InstrumentId instrument\_id)

Return the latest cached greeks for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID to get the greeks for.
*   **Returns:** The greeks for the given instrument ID.
*   **Return type:** GreeksData

#### has\_backing

If the cache has a database backing.

*   **Returns:** bool

#### has\_bars(self, BarType bar\_type) → bool

Return a value indicating whether the cache has bars for the given bar type.

*   **Parameters:** **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the bars.
*   **Return type:** bool

#### has\_index\_prices(self, InstrumentId instrument\_id) → bool

Return a value indicating whether the cache has index prices for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the index prices.
*   **Return type:** bool

#### has\_mark\_prices(self, InstrumentId instrument\_id) → bool

Return a value indicating whether the cache has mark prices for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the mark prices.
*   **Return type:** bool

#### has\_order\_book(self, InstrumentId instrument\_id) → bool

Return a value indicating whether the cache has an order book snapshot for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the order book snapshot.
*   **Return type:** bool

#### has\_quote\_ticks(self, InstrumentId instrument\_id) → bool

Return a value indicating whether the cache has quotes for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the ticks.
*   **Return type:** bool

#### has\_trade\_ticks(self, InstrumentId instrument\_id) → bool

Return a value indicating whether the cache has trades for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the ticks.
*   **Return type:** bool

#### heartbeat(self, datetime timestamp) → void

Add a heartbeat at the given timestamp.

*   **Parameters:** **timestamp** (_datetime_) – The timestamp for the heartbeat.

#### index\_price(self, InstrumentId instrument\_id, int index=0) → [IndexPriceUpdate](/docs/latest/api_reference/model/data#nautilus_trader.model.data.IndexPriceUpdate)

Return the index price for the given instrument ID at the given index (if found).

Last index price if no index specified.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the index price to get.
    *   **index** (_int_ _,_ _optional_) – The index for the index price to get.
*   **Returns:** If no index prices or no index price at index then returns `None`.
*   **Return type:** IndexPriceUpdate or `None`

#### index\_price\_count(self, InstrumentId instrument\_id) → int

The count of index prices for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the index prices.
*   **Return type:** int

#### index\_prices(self, InstrumentId instrument\_id) → list

Return index prices for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the mark prices to get.
*   **Return type:** list\[[IndexPriceUpdate](/docs/latest/api_reference/model/data#nautilus_trader.model.data.IndexPriceUpdate)\]

#### instrument(self, InstrumentId instrument\_id) → [Instrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)

Return the instrument corresponding to the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID of the instrument to return.
*   **Return type:** Instrument or `None`

#### instrument\_ids(self, Venue venue=None) → list

Return all instrument IDs held by the cache.

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue filter for the query.
*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### instruments(self, Venue venue=None, str underlying=None) → list

Return all instruments held by the cache.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue filter for the query.
    *   **underlying** (_str_ _,_ _optional_) – The underlying root symbol for the query.
*   **Return type:** list\[[Instrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)\]

#### is\_order\_closed(self, ClientOrderId client\_order\_id) → bool

Return a value indicating whether an order with the given ID is closed.

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to check.
*   **Return type:** bool

#### is\_order\_emulated(self, ClientOrderId client\_order\_id) → bool

Return a value indicating whether an order with the given ID is emulated.

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to check.
*   **Return type:** bool

#### is\_order\_inflight(self, ClientOrderId client\_order\_id) → bool

Return a value indicating whether an order with the given ID is in-flight.

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to check.
*   **Return type:** bool

#### is\_order\_open(self, ClientOrderId client\_order\_id) → bool

Return a value indicating whether an order with the given ID is open.

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to check.
*   **Return type:** bool

#### is\_order\_pending\_cancel\_local(self, ClientOrderId client\_order\_id) → bool

Return a value indicating whether an order with the given ID is pending cancel locally.

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to check.
*   **Return type:** bool

#### is\_position\_closed(self, PositionId position\_id) → bool

Return a value indicating whether a position with the given ID exists and is closed.

*   **Parameters:** **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID.
*   **Return type:** bool

#### is\_position\_open(self, PositionId position\_id) → bool

Return a value indicating whether a position with the given ID exists and is open.

*   **Parameters:** **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID.
*   **Return type:** bool

#### load\_account(self, AccountId account\_id) → Account

Load the account associated with the given account\_id (if found).

*   **Parameters:** **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID to load.
*   **Return type:** Account or `None`

#### load\_actor(self, Actor actor) → void

Load the state dictionary into the given actor.

*   **Parameters:** **actor** ([_Actor_](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) – The actor to load.

#### load\_instrument(self, InstrumentId instrument\_id) → [Instrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)

Load the instrument associated with the given instrument ID (if found).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID to load.
*   **Return type:** Instrument or `None`

#### load\_order(self, ClientOrderId client\_order\_id) → [Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)

Load the order associated with the given ID (if found).

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to load.
*   **Return type:** Order or `None`

#### load\_position(self, PositionId position\_id) → [Position](/docs/latest/api_reference/model/#nautilus_trader.model.Position)

Load the position associated with the given ID (if found).

*   **Parameters:** **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID to load.
*   **Return type:** Position or `None`

#### load\_strategy(self, Strategy strategy) → void

Load the state dictionary into the given strategy.

*   **Parameters:** **strategy** ([_Strategy_](/docs/latest/api_reference/trading#nautilus_trader.trading.Strategy)) – The strategy to load.

#### load\_synthetic(self, InstrumentId instrument\_id) → [SyntheticInstrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)

Load the synthetic instrument associated with the given instrument\_id (if found).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The synthetic instrument ID to load.
*   **Return type:** SyntheticInstrument or `None`
*   **Raises:** **ValueError** – If instrument\_id is not a synthetic instrument ID.

#### mark\_price(self, InstrumentId instrument\_id, int index=0) → [MarkPriceUpdate](/docs/latest/api_reference/model/data#nautilus_trader.model.data.MarkPriceUpdate)

Return the mark price for the given instrument ID at the given index (if found).

Last mark price if no index specified.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the mark price to get.
    *   **index** (_int_ _,_ _optional_) – The index for the mark price to get.
*   **Returns:** If no mark prices or no mark price at index then returns `None`.
*   **Return type:** MarkPriceUpdate or `None`

#### mark\_price\_count(self, InstrumentId instrument\_id) → int

The count of mark prices for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the mark prices.
*   **Return type:** int

#### mark\_prices(self, InstrumentId instrument\_id) → list

Return mark prices for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the mark prices to get.
*   **Return type:** list\[[MarkPriceUpdate](/docs/latest/api_reference/model/data#nautilus_trader.model.data.MarkPriceUpdate)\]

#### order(self, ClientOrderId client\_order\_id) → [Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)

Return the order matching the given client order ID (if found).

*   **Return type:** Order or `None`

#### order\_book(self, InstrumentId instrument\_id) → [OrderBook](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)

Return the order book for the given instrument ID (if found).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the order book to get.
*   **Returns:** If book not found for the instrument ID then returns `None`.
*   **Return type:** OrderBook or `None`

#### order\_exists(self, ClientOrderId client\_order\_id) → bool

Return a value indicating whether an order with the given ID exists.

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to check.
*   **Return type:** bool

#### order\_list(self, OrderListId order\_list\_id) → [OrderList](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.OrderList)

Return the order list matching the given order list ID (if found).

*   **Return type:** OrderList or `None`

#### order\_list\_exists(self, OrderListId order\_list\_id) → bool

Return a value indicating whether an order list with the given ID exists.

*   **Parameters:** **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId)) – The order list ID to check.
*   **Return type:** bool

#### order\_list\_ids(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Return all order list IDs.

*   **Return type:** set\[[OrderListId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId)\]

#### order\_lists(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → list

Return all order lists matching the given query filters.

_No particular order of list elements is guaranteed._

*   **Return type:** list\[[OrderList](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.OrderList)\]

#### orders(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → list

Return all orders matching the given query filters.

_No particular order of list elements is guaranteed._

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (OrderSide, default `NO_ORDER_SIDE` (no filter)) – The order side query filter.
*   **Return type:** list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### orders\_closed(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → list

Return all closed orders with the given query filters.

_No particular order of list elements is guaranteed._

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (OrderSide, default `NO_ORDER_SIDE` (no filter)) – The order side query filter.
*   **Return type:** list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### orders\_closed\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → int

Return the count of closed orders with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (OrderSide, default `NO_ORDER_SIDE` (no filter)) – The order side query filter.
*   **Return type:** int

#### orders\_emulated(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → list

Return all emulated orders with the given query filters.

_No particular order of list elements is guaranteed._

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (OrderSide, default `NO_ORDER_SIDE` (no filter)) – The order side query filter.
*   **Return type:** list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### orders\_emulated\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → int

Return the count of emulated orders with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (OrderSide, default `NO_ORDER_SIDE` (no filter)) – The order side query filter.
*   **Return type:** int

#### orders\_for\_exec\_algorithm(self, ExecAlgorithmId exec\_algorithm\_id, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → list

Return all execution algorithm orders for the given query filters.

*   **Parameters:**
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId)) – The execution algorithm ID.
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (OrderSide, default `NO_ORDER_SIDE` (no filter)) – The order side query filter.
*   **Return type:** list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### orders\_for\_exec\_spawn(self, ClientOrderId exec\_spawn\_id) → list

Return all orders for the given execution spawn ID (if found).

Will also include the primary (original) order.

*   **Parameters:** **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The execution algorithm spawning primary (original) client order ID.
*   **Return type:** list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### orders\_for\_position(self, PositionId position\_id) → list

Return all orders for the given position ID.

*   **Parameters:** **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID for the orders.
*   **Return type:** list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### orders\_inflight(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → list

Return all in-flight orders with the given query filters.

_No particular order of list elements is guaranteed._

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (OrderSide, default `NO_ORDER_SIDE` (no filter)) – The order side query filter.
*   **Return type:** list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### orders\_inflight\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → int

Return the count of in-flight orders with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (OrderSide, default `NO_ORDER_SIDE` (no filter)) – The order side query filter.
*   **Return type:** int

#### orders\_open(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → list

Return all open orders with the given query filters.

_No particular order of list elements is guaranteed._

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (OrderSide, default `NO_ORDER_SIDE` (no filter)) – The order side query filter.
*   **Return type:** list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### orders\_open\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → int

Return the count of open orders with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (OrderSide, default `NO_ORDER_SIDE` (no filter)) – The order side query filter.
*   **Return type:** int

#### orders\_total\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → int

Return the total count of orders with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (OrderSide, default `NO_ORDER_SIDE` (no filter)) – The order side query filter.
*   **Return type:** int

#### own\_ask\_orders(self, InstrumentId instrument\_id, set status=None, uint64\_t accepted\_buffer\_ns=0, uint64\_t ts\_now=0) → dict

Return own ask orders for the given instrument ID (if found).

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the own orders to get. Note this is the standard Cython InstrumentId.
    *   **status** (_set_ \*\[\*_OrderStatus_ _\]_ _,_ _optional_) – The order status to filter for. Empty price levels after filtering are excluded from the result.
    *   **accepted\_buffer\_ns** (_uint64\_t_ _,_ _optional_) – The minimum time in nanoseconds that must have elapsed since the order was accepted. Orders accepted less than this time ago will be filtered out.
    *   **ts\_now** (_uint64\_t_ _,_ _optional_) – The current time in nanoseconds. Required if accepted\_buffer\_ns > 0.
*   **Returns:** If own book not found for the instrument ID then returns `None`.
*   **Return type:** dict\[Decimal, list\[Order\]\] or `None`
*   **Raises:** **ValueError** – If accepted\_buffer\_ns > 0 and ts\_now == 0.

#### own\_bid\_orders(self, InstrumentId instrument\_id, set status=None, uint64\_t accepted\_buffer\_ns=0, uint64\_t ts\_now=0) → dict

Return own bid orders for the given instrument ID (if found).

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the own orders to get. Note this is the standard Cython InstrumentId.
    *   **status** (_set_ \*\[\*_OrderStatus_ _\]_ _,_ _optional_) – The order status to filter for. Empty price levels after filtering are excluded from the result.
    *   **accepted\_buffer\_ns** (_uint64\_t_ _,_ _optional_) – The minimum time in nanoseconds that must have elapsed since the order was accepted. Orders accepted less than this time ago will be filtered out.
    *   **ts\_now** (_uint64\_t_ _,_ _optional_) – The current time in nanoseconds. Required if accepted\_buffer\_ns > 0.
*   **Returns:** If own book not found for the instrument ID then returns `None`.
*   **Return type:** dict\[Decimal, list\[Order\]\] or `None`
*   **Raises:** **ValueError** – If accepted\_buffer\_ns > 0 and ts\_now == 0.

#### own\_order\_book(self, InstrumentId instrument\_id)

Return the own order book for the given instrument ID (if found).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the own order book to get. Note this is the standard Cython InstrumentId.
*   **Returns:** If own book not found for the instrument ID then returns `None`.
*   **Return type:** nautilus\_pyo3.OwnOrderBook or `None`

#### persist\_account\_events

If account state events are written to the backing database.

*   **Returns:** bool

#### position(self, PositionId position\_id) → [Position](/docs/latest/api_reference/model/#nautilus_trader.model.Position)

Return the position associated with the given ID (if found).

*   **Parameters:** **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID.
*   **Return type:** Position or `None`

#### position\_closed\_ids(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Return all closed position IDs with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
*   **Return type:** set\[[PositionId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)\]

#### position\_exists(self, PositionId position\_id) → bool

Return a value indicating whether a position with the given ID exists.

*   **Parameters:** **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID.
*   **Return type:** int

#### position\_for\_order(self, ClientOrderId client\_order\_id) → [Position](/docs/latest/api_reference/model/#nautilus_trader.model.Position)

Return the position associated with the given client order ID (if found).

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
*   **Return type:** Position or `None`

#### position\_id(self, ClientOrderId client\_order\_id) → [PositionId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)

Return the position ID associated with the given client order ID (if found).

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID associated with the position.
*   **Return type:** PositionId or `None`

#### position\_ids(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Return all position IDs with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
*   **Return type:** set\[[PositionId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)\]

#### position\_open\_ids(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Return all open position IDs with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
*   **Return type:** set\[[PositionId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)\]

#### position\_snapshot\_bytes(self, PositionId position\_id) → list

Return the raw pickled snapshot bytes for the given position ID.

*   **Parameters:** **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID to get snapshot bytes for.
*   **Returns:** The list of pickled snapshot bytes, or empty list if no snapshots exist.
*   **Return type:** list\[bytes\]

#### position\_snapshot\_ids(self, InstrumentId instrument\_id=None) → set

Return all position IDs for position snapshots with the given instrument filter.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
*   **Return type:** set\[[PositionId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)\]

#### position\_snapshots(self, PositionId position\_id=None) → list

Return all position snapshots with the given optional identifier filter.

*   **Parameters:** **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId) _,_ _optional_) – The position ID query filter.
*   **Return type:** list\[[Position](/docs/latest/api_reference/model/#nautilus_trader.model.Position)\]

#### positions(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, PositionSide side=PositionSide.NO\_POSITION\_SIDE) → list

Return all positions with the given query filters.

_No particular order of list elements is guaranteed._

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (PositionSide, default `NO_POSITION_SIDE` (no filter)) – The position side query filter.
*   **Return type:** list\[[Position](/docs/latest/api_reference/model/#nautilus_trader.model.Position)\]

#### positions\_closed(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → list

Return all closed positions with the given query filters.

_No particular order of list elements is guaranteed._

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
*   **Return type:** list\[[Position](/docs/latest/api_reference/model/#nautilus_trader.model.Position)\]

#### positions\_closed\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → int

Return the count of closed positions with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
*   **Return type:** int

#### positions\_open(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, PositionSide side=PositionSide.NO\_POSITION\_SIDE) → list

Return all open positions with the given query filters.

_No particular order of list elements is guaranteed._

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (PositionSide, default `NO_POSITION_SIDE` (no filter)) – The position side query filter.
*   **Return type:** list\[[Position](/docs/latest/api_reference/model/#nautilus_trader.model.Position)\]

#### positions\_open\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, PositionSide side=PositionSide.NO\_POSITION\_SIDE) → int

Return the count of open positions with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (PositionSide, default `NO_POSITION_SIDE` (no filter)) – The position side query filter.
*   **Return type:** int

#### positions\_total\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, PositionSide side=PositionSide.NO\_POSITION\_SIDE) → int

Return the total count of positions with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (PositionSide, default `NO_POSITION_SIDE` (no filter)) – The position side query filter.
*   **Return type:** int

#### price(self, InstrumentId instrument\_id, PriceType price\_type) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price for the given instrument ID and price type.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the price.
    *   **price\_type** (_PriceType_) – The price type for the query.
*   **Return type:** Price or `None`

#### prices(self, PriceType price\_type) → dict

Return a map of latest prices per instrument ID for the given price type.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the price.
    *   **price\_type** (_PriceType_) – The price type for the query.
*   **Returns:** Includes key value pairs for prices which exist.
*   **Return type:** dict\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)\]

#### purge\_account\_events(self, uint64\_t ts\_now, uint64\_t lookback\_secs=0, bool purge\_from\_database=False) → void

Purge all account state events which are outside the lookback window.

*   **Parameters:**
    *   **ts\_now** (_uint64\_t_) – The current UNIX timestamp (nanoseconds).
    *   **lookback\_secs** (_uint64\_t_ _,_ _default 0_) – The purge lookback window (seconds) from when the account state event occurred. Only events which are outside the lookback window will be purged. A value of 0 means purge all account state events.
    *   **purge\_from\_database** (_bool_ _,_ _default False_) – If purging operations will also delete from the backing database, in addition to the cache.

#### purge\_closed\_orders(self, uint64\_t ts\_now, uint64\_t buffer\_secs=0, bool purge\_from\_database=False) → void

Purge all closed orders from the cache.

*   **Parameters:**
    *   **ts\_now** (_uint64\_t_) – The current UNIX timestamp (nanoseconds).
    *   **buffer\_secs** (_uint64\_t_ _,_ _default 0_) – The purge buffer (seconds) from when the order was closed. Only orders that have been closed for at least this amount of time will be purged. A value of 0 means purge all closed orders regardless of when they were closed.
    *   **purge\_from\_database** (_bool_ _,_ _default False_) – If purging operations will also delete from the backing database, in addition to the cache.

#### purge\_closed\_positions(self, uint64\_t ts\_now, uint64\_t buffer\_secs=0, bool purge\_from\_database=False) → void

Purge all closed positions from the cache.

*   **Parameters:**
    *   **ts\_now** (_uint64\_t_) – The current UNIX timestamp (nanoseconds).
    *   **buffer\_secs** (_uint64\_t_ _,_ _default 0_) – The purge buffer (seconds) from when the position was closed. Only positions that have been closed for at least this amount of time will be purged. A value of 0 means purge all closed positions regardless of when they were closed.
    *   **purge\_from\_database** (_bool_ _,_ _default False_) – If purging operations will also delete from the backing database, in addition to the cache.

#### purge\_order(self, ClientOrderId client\_order\_id, bool purge\_from\_database=False) → void

Purge the order for the given client order ID from the cache (if found).

For safety, an order is prevented from being purged if it’s open.

*   **Parameters:**
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to purge.
    *   **purge\_from\_database** (_bool_ _,_ _default False_) – If purging operations will also delete from the backing database, in addition to the cache.

#### purge\_position(self, PositionId position\_id, bool purge\_from\_database=False) → void

Purge the position for the given position ID from the cache (if found).

For safety, a position is prevented from being purged if it’s open.

*   **Parameters:**
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID to purge.
    *   **purge\_from\_database** (_bool_ _,_ _default False_) – If purging operations will also delete from the backing database, in addition to the cache.

#### quote\_tick(self, InstrumentId instrument\_id, int index=0) → [QuoteTick](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)

Return the quote tick for the given instrument ID at the given index (if found).

Last quote tick if no index specified.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the tick to get.
    *   **index** (_int_ _,_ _optional_) – The index for the tick to get.
*   **Returns:** If no ticks or no tick at index then returns `None`.
*   **Return type:** QuoteTick or `None`

#### quote\_tick\_count(self, InstrumentId instrument\_id) → int

The count of quotes for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the ticks.
*   **Return type:** int

#### quote\_ticks(self, InstrumentId instrument\_id) → list

Return the quotes for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the ticks to get.
*   **Return type:** list\[[QuoteTick](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)\]

#### reset(self) → void

Reset the cache.

All stateful fields are reset to their initial value.

#### set\_mark\_xrate(self, Currency from\_currency, Currency to\_currency, double xrate) → void

Set the exchange rate based on mark price.

Will also set the inverse xrate automatically.

*   **Parameters:**
    *   **from\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The base currency for the exchange rate to set.
    *   **to\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The quote currency for the exchange rate to set.
    *   **xrate** (_double_) – The exchange rate based on mark price.
*   **Raises:** **ValueError** – If xrate is zero.

#### set\_specific\_venue(self, Venue venue) → void

Set a specific venue that the cache will use for subsequent account\_for\_venue calls.

Primarily for Interactive Brokers, a multi-venue brokerage where account updates are not tied to a single venue.

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The specific venue to set.

#### snapshot\_order\_state(self, Order order) → void

Snapshot the state dictionary for the given order.

This method will persist to the backing cache database.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to snapshot the state for.

#### snapshot\_position(self, Position position) → void

Snapshot the given position in its current state.

The position ID will be appended with a UUID v4 string.

*   **Parameters:** **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position)) – The position to snapshot.

#### snapshot\_position\_state(self, Position position, uint64\_t ts\_snapshot, Money unrealized\_pnl=None, bool open\_only=True) → void

Snapshot the state dictionary for the given position.

This method will persist to the backing cache database.

*   **Parameters:**
    *   **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position)) – The position to snapshot the state for.
    *   **ts\_snapshot** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the snapshot was taken.
    *   **unrealized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The current unrealized PnL for the position.
    *   **open\_only** (_bool_ _,_ _default True_) – If only open positions should be snapshot, this flag helps to avoid race conditions where a position is snapshot when no longer open.

#### strategy\_id\_for\_order(self, ClientOrderId client\_order\_id) → [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)

Return the strategy ID associated with the given ID (if found).

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID associated with the strategy.
*   **Return type:** StrategyId or `None`

#### strategy\_id\_for\_position(self, PositionId position\_id) → [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)

Return the strategy ID associated with the given ID (if found).

*   **Parameters:** **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID associated with the strategy.
*   **Return type:** StrategyId or `None`

#### strategy\_ids(self) → set

Return all strategy IDs.

*   **Return type:** set\[[StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)\]

#### synthetic(self, InstrumentId instrument\_id) → [SyntheticInstrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)

Return the synthetic instrument corresponding to the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID of the synthetic instrument to return.
*   **Return type:** SyntheticInstrument or `None`
*   **Raises:** **ValueError** – If instrument\_id is not a synthetic instrument ID.

#### synthetic\_ids(self) → list

Return all synthetic instrument IDs held by the cache.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### synthetics(self) → list

Return all synthetic instruments held by the cache.

*   **Return type:** list\[[SyntheticInstrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)\]

#### tick\_capacity

The caches tick capacity.

*   **Returns:** int

#### trade\_tick(self, InstrumentId instrument\_id, int index=0) → [TradeTick](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)

Return the trade tick for the given instrument ID at the given index (if found).

Last trade tick if no index specified.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the tick to get.
    *   **index** (_int_ _,_ _optional_) – The index for the tick to get.
*   **Returns:** If no ticks or no tick at index then returns `None`.
*   **Return type:** TradeTick or `None`

#### trade\_tick\_count(self, InstrumentId instrument\_id) → int

The count of trades for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the ticks.
*   **Return type:** int

#### trade\_ticks(self, InstrumentId instrument\_id) → list

Return trades for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the ticks to get.
*   **Return type:** list\[[TradeTick](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)\]

#### update\_account(self, Account account) → void

Update the given account in the cache.

*   **Parameters:** **account** (_The account to update_ \*(\*_from last event_ _)_ _._)

#### update\_actor(self, Actor actor) → void

Update the given actor state in the cache.

*   **Parameters:** **actor** ([_Actor_](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) – The actor to update.

#### update\_order(self, Order order) → void

Update the given order in the cache.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to update (from last event).

#### update\_order\_pending\_cancel\_local(self, Order order) → void

Update the given order as pending cancel locally.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to update.

#### update\_own\_order\_book(self, Order order) → void

Update the own order book for the given order.

Orders without prices (MARKET, etc.) are skipped as they cannot be represented in own books.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to update.

#### update\_position(self, Position position) → void

Update the given position in the cache.

*   **Parameters:** **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position)) – The position to update (from last event).

#### update\_strategy(self, Strategy strategy) → void

Update the given strategy state in the cache.

*   **Parameters:** **strategy** ([_Strategy_](/docs/latest/api_reference/trading#nautilus_trader.trading.Strategy)) – The strategy to update.

#### venue\_order\_id(self, ClientOrderId client\_order\_id) → [VenueOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)

Return the order ID matching the given client order ID (if found).

*   **Return type:** VenueOrderId or `None`

#### yield\_curve(self, str curve\_name)

Return the latest cached yield curve for the given curve name.

*   **Parameters:** **curve\_name** (_str_) – The name of the yield curve to get.
*   **Returns:** The interest rate curve for the given currency.
*   **Return type:** YieldCurveData

## Class: CacheDatabaseAdapter

Bases: `CacheDatabaseFacade`

CacheDatabaseAdapter(TraderId trader\_id, UUID4 instance\_id, Serializer serializer, config: CacheConfig | None = None) -> None

Provides a generic cache database adapter.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID for the adapter.
    *   **instance\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The instance ID for the adapter.
    *   **serializer** ([_Serializer_](/docs/latest/api_reference/serialization#nautilus_trader.serialization.base.Serializer)) – The serializer for database operations.
    *   **config** ([_CacheConfig_](/docs/latest/api_reference/config#nautilus_trader.cache.config.CacheConfig) _,_ _optional_) – The configuration for the instance.
*   **Raises:** **TypeError** – If config is not of type CacheConfig.

#### WARNING

Redis can only accurately store int64 types to 17 digits of precision. Therefore nanosecond timestamp int64’s with 19 digits will lose 2 digits of precision when persisted. One way to solve this is to ensure the serializer converts timestamp int64’s to strings on the way into Redis, and converts timestamp strings back to int64’s on the way out. One way to achieve this is to set the timestamps\_as\_str flag to true for the MsgSpecSerializer, as per the default implementations for both TradingNode and BacktestEngine.

#### add(self, str key, bytes value) → void

Add the given general object value to the database.

*   **Parameters:**
    *   **key** (_str_) – The key to write to.
    *   **value** (_bytes_) – The object value.

#### add\_account(self, Account account) → void

Add the given account to the database.

*   **Parameters:** **account** (_Account_) – The account to add.

#### add\_currency(self, Currency currency) → void

Add the given currency to the database.

*   **Parameters:** **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency to add.

#### add\_instrument(self, Instrument instrument) → void

Add the given instrument to the database.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument to add.

#### add\_order(self, Order order, PositionId position\_id=None, ClientId client\_id=None) → void

Add the given order to the database.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to add.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId) _,_ _optional_) – The position ID to associate with this order.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The execution client ID to associate with this order.

#### add\_position(self, Position position) → void

Add the given position to the database.

*   **Parameters:** **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position)) – The position to add.

#### add\_synthetic(self, SyntheticInstrument synthetic) → void

Add the given synthetic instrument to the database.

*   **Parameters:** **synthetic** ([_SyntheticInstrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)) – The synthetic instrument to add.

#### close(self) → void

Close the backing database adapter.

#### delete\_account\_event(self, AccountId account\_id, str event\_id) → void

Delete the given account event from the database.

*   **Parameters:**
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID to delete events for.
    *   **event\_id** (_str_) – The event ID to delete.

#### delete\_actor(self, ComponentId component\_id) → void

Delete the given actor from the database.

*   **Parameters:** **component\_id** ([_ComponentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) – The ID of the actor state dictionary to delete.

#### delete\_order(self, ClientOrderId client\_order\_id) → void

Delete the given order from the database.

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to delete.

#### delete\_position(self, PositionId position\_id) → void

Delete the given position from the database.

*   **Parameters:** **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID to delete.

#### delete\_strategy(self, StrategyId strategy\_id) → void

Delete the given strategy from the database.

*   **Parameters:** **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The ID of the strategy state dictionary to delete.

#### flush(self) → void

Flush the database which clears all data.

#### heartbeat(self, datetime timestamp) → void

Add a heartbeat at the given timestamp.

*   **Parameters:** **timestamp** (_datetime_) – The timestamp for the heartbeat.

#### index\_order\_position(self, ClientOrderId client\_order\_id, PositionId position\_id) → void

Add an index entry for the given client\_order\_id to position\_id.

*   **Parameters:**
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to index.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID to index.

#### index\_venue\_order\_id(self, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id) → void

Add an index entry for the given venue\_order\_id to client\_order\_id.

*   **Parameters:**
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to index.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID to index.

#### keys(self, str pattern='\*') → list

Return all keys in the database matching the given pattern.

*   **Parameters:** **pattern** (_str_ _,_ _default '\*'_) – The glob-style pattern to match against the keys in the database.
*   **Return type:** list\[str\]
*   **Raises:** **ValueError** – If pattern is not a valid string.

#### WARNING

Using the default ‘\*’ pattern string can have serious performance implications and can take a long time to execute if many keys exist in the database. This operation can lead to high memory and CPU usage, and should be used with caution, especially in production environments.

#### load(self) → dict

Load all general objects from the database using bulk loading for efficiency.

*   **Return type:** dict\[str, bytes\]

#### load\_account(self, AccountId account\_id) → Account

Load the account associated with the given account ID (if found).

*   **Parameters:** **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID to load.
*   **Return type:** Account or `None`

#### load\_accounts(self) → dict

Load all accounts from the database.

*   **Return type:** dict\[[AccountId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId), Account\]

#### load\_actor(self, ComponentId component\_id) → dict

Load the state for the given actor.

*   **Parameters:** **component\_id** ([_ComponentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) – The ID of the actor state dictionary to load.
*   **Return type:** dict\[str, Any\]

#### load\_all(self) → dict

Load all cache data from the database.

*   **Returns:** A dictionary containing all cache data organized by category.
*   **Return type:** dict\[str, dict\]

#### load\_currencies(self) → dict

Load all currencies from the database using bulk loading for efficiency.

*   **Return type:** dict\[str, [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)\]

#### load\_currency(self, str code) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Load the currency associated with the given currency code (if found).

*   **Parameters:** **code** (_str_) – The currency code to load.
*   **Return type:** Currency or `None`

#### load\_index\_order\_client(self) → dict

Load the order to execution client index from the database.

*   **Return type:** dict\[[ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId), [ClientId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)\]

#### load\_index\_order\_position(self) → dict

Load the order to position index from the database.

*   **Return type:** dict\[[ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId), [PositionId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)\]

#### load\_instrument(self, InstrumentId instrument\_id) → [Instrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)

Load the instrument associated with the given instrument ID (if found).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID to load.
*   **Return type:** Instrument or `None`

#### load\_instruments(self) → dict

Load all instruments from the database using bulk loading for efficiency.

*   **Return type:** dict\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), [Instrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)\]

#### load\_order(self, ClientOrderId client\_order\_id) → [Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)

Load the order associated with the given client order ID (if found).

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to load.
*   **Return type:** Order or `None`

#### load\_orders(self) → dict

Load all orders from the database.

*   **Return type:** dict\[[ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId), [Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### load\_position(self, PositionId position\_id) → [Position](/docs/latest/api_reference/model/#nautilus_trader.model.Position)

Load the position associated with the given ID (if found).

*   **Parameters:** **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID to load.
*   **Return type:** Position or `None`

#### load\_positions(self) → dict

Load all positions from the database.

*   **Return type:** dict\[[PositionId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId), [Position](/docs/latest/api_reference/model/#nautilus_trader.model.Position)\]

#### load\_strategy(self, StrategyId strategy\_id) → dict

Load the state for the given strategy.

*   **Parameters:** **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The ID of the strategy state dictionary to load.
*   **Return type:** dict\[str, bytes\]

#### load\_synthetic(self, InstrumentId instrument\_id) → [SyntheticInstrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)

Load the synthetic instrument associated with the given synthetic instrument ID (if found).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The synthetic instrument ID to load.
*   **Return type:** SyntheticInstrument or `None`
*   **Raises:** **ValueError** – If instrument\_id is not for a synthetic instrument.

#### load\_synthetics(self) → dict

Load all synthetic instruments from the database using bulk loading for efficiency.

*   **Return type:** dict\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), [SyntheticInstrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)\]

#### snapshot\_order\_state(self, Order order) → void

Snapshot the state of the given order.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order for the state snapshot.

#### snapshot\_position\_state(self, Position position, uint64\_t ts\_snapshot, Money unrealized\_pnl=None) → void

Snapshot the state of the given position.

*   **Parameters:**
    *   **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position)) – The position for the state snapshot.
    *   **ts\_snapshot** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the snapshot was taken.
    *   **unrealized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The unrealized PnL for the state snapshot.

#### update\_account(self, Account account) → void

Update the given account in the database.

*   **Parameters:** **account** (_The account to update_ \*(\*_from last event_ _)_ _._)

#### update\_actor(self, Actor actor) → void

Update the given actor state in the database.

*   **Parameters:** **actor** ([_Actor_](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) – The actor to update.

#### update\_order(self, Order order) → void

Update the given order in the database.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to update (from last event).

#### update\_position(self, Position position) → void

Update the given position in the database.

*   **Parameters:** **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position)) – The position to update (from last event).

#### update\_strategy(self, Strategy strategy) → void

Update the given strategy state in the database.

*   **Parameters:** **strategy** ([_Strategy_](/docs/latest/api_reference/trading#nautilus_trader.trading.Strategy)) – The strategy to update.

## Class: Cache

Bases: [`CacheFacade`](#nautilus_trader.cache.base.CacheFacade)

Cache(CacheDatabaseFacade database: CacheDatabaseFacade | None = None, config: CacheConfig | None = None) -> None

Provides a common object cache for market and execution related data.

*   **Parameters:**
    *   **database** (_CacheDatabaseFacade_ _,_ _optional_) – The database adapter for the cache. If `None` then will bypass persistence.
    *   **config** ([_CacheConfig_](/docs/latest/api_reference/config#nautilus_trader.cache.config.CacheConfig) _,_ _optional_) – The cache configuration.
*   **Raises:** **TypeError** – If config is not of type CacheConfig.

#### account(self, AccountId account\_id) → Account

Return the account matching the given ID (if found).

*   **Parameters:** **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID.
*   **Return type:** Account or `None`

#### account\_for\_venue(self, Venue venue) → Account

Return the account matching the given client ID (if found).

If unique\_venue is set, it will be used instead of the provided venue.

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the account.
*   **Return type:** Account or `None`

#### account\_id(self, Venue venue) → [AccountId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)

Return the account ID for the given venue (if found).

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the account ID.
*   **Return type:** AccountId or `None`

#### accounts(self) → list

Return all accounts in the cache.

*   **Return type:** list\[Account\]

#### actor\_ids(self) → set

Return all actor IDs.

*   **Return type:** set\[[ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)\]

#### add(self, str key, bytes value) → void

Add the given general object value to the cache.

The cache is agnostic to what the object actually is (and how it may be serialized), offering maximum flexibility.

*   **Parameters:**
    *   **key** (_str_) – The cache key for the object.
    *   **value** (_bytes_) – The object value to write.

#### add\_account(self, Account account) → void

Add the given account to the cache.

*   **Parameters:** **account** (_Account_) – The account to add.
*   **Raises:** **ValueError** – If account\_id is already contained in the cache.

#### add\_bar(self, Bar bar) → void

Add the given bar to the cache.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar to add.

#### add\_bars(self, list bars) → void

Add the given bars to the cache.

*   **Parameters:** **bars** (_list_ _\[_[_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar) _\]_) – The bars to add.

#### add\_currency(self, Currency currency) → void

Add the given currency to the cache.

*   **Parameters:** **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency to add.

#### add\_funding\_rate(self, FundingRateUpdate funding\_rate) → void

Add the given funding rate update to the cache.

*   **Parameters:** **funding\_rate** ([_FundingRateUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.FundingRateUpdate)) – The funding rate update to add.

#### add\_greeks(self, greeks) → void

Add greeks to the cache.

*   **Parameters:** **greeks** (_GreeksData_) – The greeks to add.

#### add\_index\_price(self, IndexPriceUpdate index\_price) → void

Add the given index price update to the cache.

*   **Parameters:** **index\_price** ([_IndexPriceUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.IndexPriceUpdate)) – The index price update to add.

#### add\_instrument(self, Instrument instrument) → void

Add the given instrument to the cache.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument to add.

#### add\_mark\_price(self, MarkPriceUpdate mark\_price) → void

Add the given mark price update to the cache.

*   **Parameters:** **mark\_price** ([_MarkPriceUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.MarkPriceUpdate)) – The mark price update to add.

#### add\_order(self, Order order, PositionId position\_id=None, ClientId client\_id=None, bool overwrite=False) → void

Add the given order to the cache indexed with the given position ID.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to add.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId) _,_ _optional_) – The position ID to index for the order.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The execution client ID for order routing.
    *   **overwrite** (_bool_ _,_ _default False_) – If the added order should ‘overwrite’ any existing order and replace it in the cache. This is currently used for emulated orders which are being released and transformed into another type.
*   **Raises:** **ValueError** – If order.client\_order\_id is already contained in the cache.

#### add\_order\_book(self, OrderBook order\_book) → void

Add the given order book to the cache.

*   **Parameters:** **order\_book** ([_OrderBook_](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)) – The order book to add.

#### add\_order\_list(self, OrderList order\_list) → void

Add the given order list to the cache.

*   **Parameters:** **order\_list** ([_OrderList_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.OrderList)) – The order\_list to add.
*   **Raises:** **ValueError** – If order\_list.id is already contained in the cache.

#### add\_own\_order\_book(self, own\_order\_book) → void

Add the given own order book to the cache.

*   **Parameters:** **own\_order\_book** (_nautilus\_pyo3.OwnOrderBook_) – The own order book to add.

#### add\_position(self, Position position, OmsType oms\_type) → void

Add the given position to the cache.

*   **Parameters:**
    *   **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position)) – The position to add.
    *   **oms\_type** (_OmsType_) – The order management system type for the position.
*   **Raises:** **ValueError** – If oms\_type is `HEDGING` and a virtual position.id is already contained in the cache.

#### add\_position\_id(self, PositionId position\_id, Venue venue, ClientOrderId client\_order\_id, StrategyId strategy\_id) → void

Index the given position ID with the other given IDs.

*   **Parameters:**
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID to index.
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue ID to index with the position ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to index with the position ID.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID to index with the position ID.

#### add\_quote\_tick(self, QuoteTick tick) → void

Add the given quote tick to the cache.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick to add.

#### add\_quote\_ticks(self, list ticks) → void

Add the given quotes to the cache.

*   **Parameters:** **ticks** (_list_ _\[_[_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick) _\]_) – The ticks to add.

#### add\_synthetic(self, SyntheticInstrument synthetic) → void

Add the given synthetic instrument to the cache.

*   **Parameters:** **synthetic** ([_SyntheticInstrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)) – The synthetic instrument to add.

#### add\_trade\_tick(self, TradeTick tick) → void

Add the given trade tick to the cache.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick to add.

#### add\_trade\_ticks(self, list ticks) → void

Add the given trades to the cache.

*   **Parameters:** **ticks** (_list_ _\[_[_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick) _\]_) – The ticks to add.

#### add\_venue\_order\_id(self, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id, bool overwrite=False) → void

Index the given client order ID with the given venue order ID.

*   **Parameters:**
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to index.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID to index.
    *   **overwrite** (_bool_ _,_ _default False_) – If the venue order ID will ‘overwrite’ any existing indexing and replace it in the cache. This is currently used for updated orders where the venue order ID may change.
*   **Raises:** **ValueError** – If overwrite is False and the client\_order\_id is already indexed with a different venue\_order\_id.

#### add\_yield\_curve(self, yield\_curve) → void

Add a yield curve to the cache.

*   **Parameters:** **yield\_curve** (_YieldCurveData_) – The yield curve to add.

#### audit\_own\_order\_books(self) → void

Audit all own order books against open and inflight order indexes.

Ensures closed orders are removed from own order books. This includes both orders tracked in \_index\_orders\_open (ACCEPTED, TRIGGERED, PENDING\_\*, PARTIALLY\_FILLED) and \_index\_orders\_inflight (INITIALIZED, SUBMITTED) to prevent false positives during venue latency windows.

Logs all failures as errors.

#### bar(self, BarType bar\_type, int index=0) → [Bar](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)

Return the bar for the given bar type at the given index (if found).

Last bar if no index specified.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type to get.
    *   **index** (_int_ _,_ _optional_) – The index for the bar to get.
*   **Returns:** If no bars or no bar at index then returns `None`.
*   **Return type:** Bar or `None`

#### bar\_capacity

The caches bar capacity.

*   **Returns:** int

#### bar\_count(self, BarType bar\_type) → int

The count of bars for the given bar type.

*   **Parameters:** **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type to count.
*   **Return type:** int

#### bar\_types(self, InstrumentId instrument\_id=None, price\_type=None, aggregation\_source=None) → list

Return all bar types with the given query filters.

If a filter parameter is `None`, then no filtering occurs for that parameter.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **price\_type** (_PriceType_ _,_ _optional_) – The price type query filter.
    *   **aggregation\_source** (_AggregationSource_ _,_ _optional_) – The aggregation source query filter.
*   **Return type:** list\[[BarType](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)\]

#### bars(self, BarType bar\_type) → list

Return bars for the given bar type.

*   **Parameters:** **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for bars to get.
*   **Return type:** list\[[Bar](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)\]

#### book\_update\_count(self, InstrumentId instrument\_id) → int

The count of order book updates for the given instrument ID.

Will return zero if there is no book for the instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the book.
*   **Return type:** int

#### build\_index(self) → void

Build the cache index from objects currently held in memory.

#### cache\_accounts(self) → void

Clear the current accounts cache and load accounts from the cache database.

#### cache\_all(self) → void

Clears and loads the currencies, instruments, synthetics, accounts, orders, and positions. from the cache database.

#### cache\_currencies(self) → void

Clear the current currencies cache and load currencies from the cache database.

#### cache\_general(self) → void

Clear the current general cache and load the general objects from the cache database.

#### cache\_instruments(self) → void

Clear the current instruments cache and load instruments from the cache database.

#### cache\_order\_lists(self) → void

Clear the current order lists cache and load order lists using cached orders.

#### cache\_orders(self) → void

Clear the current orders cache and load orders from the cache database.

#### cache\_positions(self) → void

Clear the current positions cache and load positions from the cache database.

#### cache\_synthetics(self) → void

Clear the current synthetic instruments cache and load synthetic instruments from the cache database.

#### calculate\_unrealized\_pnl(self, Position position) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### check\_integrity(self) → bool

Check integrity of data within the cache.

All data should be loaded from the database prior to this call. If an error is found then a log error message will also be produced.

*   **Returns:** True if checks pass, else False.
*   **Return type:** bool

#### check\_residuals(self) → bool

Check for any residual open state and log warnings if any are found.

‘Open state’ is considered to be open orders and open positions.

*   **Returns:** True if residuals exist, else False.
*   **Return type:** bool

#### clear\_index(self) → void

#### clear\_mark\_xrate(self, Currency from\_currency, Currency to\_currency) → void

Clear the exchange rate based on mark price.

*   **Parameters:**
    *   **from\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The base currency for the exchange rate to clear.
    *   **to\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The quote currency for the exchange rate to clear.

#### clear\_mark\_xrates(self) → void

Clear the exchange rates based on mark price.

#### client\_id(self, ClientOrderId client\_order\_id) → [ClientId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)

Return the specific execution client ID matching the given client order ID (if found).

*   **Return type:** ClientId or `None`

#### client\_order\_id(self, VenueOrderId venue\_order\_id) → [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)

Return the client order ID matching the given venue order ID (if found).

*   **Parameters:** **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue assigned order ID.
*   **Return type:** ClientOrderId or `None`

#### client\_order\_ids(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Return all client order IDs with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
*   **Return type:** set\[[ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)\]

#### client\_order\_ids\_closed(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Return all closed client order IDs with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
*   **Return type:** set\[[ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)\]

#### client\_order\_ids\_emulated(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Return all emulated client order IDs with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
*   **Return type:** set\[[ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)\]

#### client\_order\_ids\_inflight(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Return all in-flight client order IDs with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
*   **Return type:** set\[[ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)\]

#### client\_order\_ids\_open(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Return all open client order IDs with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
*   **Return type:** set\[[ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)\]

#### delete\_actor(self, Actor actor) → void

Delete the given actor from the cache.

*   **Parameters:** **actor** ([_Actor_](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) – The actor to deregister.
*   **Raises:** **ValueError** – If actor is not contained in the actors index.

#### delete\_strategy(self, Strategy strategy) → void

Delete the given strategy from the cache.

*   **Parameters:** **strategy** ([_Strategy_](/docs/latest/api_reference/trading#nautilus_trader.trading.Strategy)) – The strategy to deregister.
*   **Raises:** **ValueError** – If strategy is not contained in the strategies index.

#### dispose(self) → void

Dispose of the cache which will close any underlying database adapter.

#### exec\_algorithm\_ids(self) → set

Return all execution algorithm IDs.

*   **Return type:** set\[[ExecAlgorithmId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId)\]

#### exec\_spawn\_total\_filled\_qty(self, ClientOrderId exec\_spawn\_id, bool active\_only=False) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Return the total filled quantity for the given execution spawn ID (if found).

If no execution spawn ID matches then returns `None`.

*   **Parameters:**
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The execution algorithm spawning primary (original) client order ID.
    *   **active\_only** (_bool_ _,_ _default False_) – The flag to filter for active execution spawn orders only.
*   **Return type:** Quantity or `None`

#### exec\_spawn\_total\_leaves\_qty(self, ClientOrderId exec\_spawn\_id, bool active\_only=False) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Return the total leaves quantity for the given execution spawn ID (if found).

If no execution spawn ID matches then returns `None`.

*   **Parameters:**
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The execution algorithm spawning primary (original) client order ID.
    *   **active\_only** (_bool_ _,_ _default False_) – The flag to filter for active execution spawn orders only.
*   **Return type:** Quantity or `None`

#### exec\_spawn\_total\_quantity(self, ClientOrderId exec\_spawn\_id, bool active\_only=False) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Return the total quantity for the given execution spawn ID (if found).

If no execution spawn ID matches then returns `None`.

*   **Parameters:**
    *   **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The execution algorithm spawning primary (original) client order ID.
    *   **active\_only** (_bool_ _,_ _default False_) – The flag to filter for active execution spawn orders only.
*   **Return type:** Quantity or `None`

#### flush\_db(self) → void

Flush the caches database which permanently removes all persisted data.

#### WARNING

Permanent data loss.

#### force\_remove\_from\_own\_order\_book(self, ClientOrderId client\_order\_id) → void

Force removal of an order from own order books and clean up all indexes.

This method is used when order.apply() fails and we need to ensure terminal orders are properly cleaned up from own books and all relevant indexes. Replicates the index cleanup that update\_order performs for closed orders.

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to remove.

#### funding\_rate(self, InstrumentId instrument\_id) → [FundingRateUpdate](/docs/latest/api_reference/model/data#nautilus_trader.model.data.FundingRateUpdate)

Return the funding rate for the given instrument ID (if found).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the funding rate to get.
*   **Returns:** If no funding rate then returns `None`.
*   **Return type:** FundingRateUpdate or `None`

#### get(self, str key) → bytes

Return the general object for the given key.

The cache is agnostic to what the object actually is (and how it may be serialized), offering maximum flexibility.

*   **Parameters:** **key** (_str_) – The cache key for the object.
*   **Return type:** bytes or `None`

#### get\_mark\_xrate(self, Currency from\_currency, Currency to\_currency)

Return the exchange rate based on mark price.

Will return `None` if an exchange rate has not been set.

*   **Parameters:**
    *   **from\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency to convert from.
    *   **to\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency to convert to.
*   **Return type:** float or `None`

#### get\_xrate(self, Venue venue, Currency from\_currency, Currency to\_currency, PriceType price\_type=PriceType.MID)

Return the calculated exchange rate.

If the exchange rate cannot be calculated then returns `None`.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the exchange rate.
    *   **from\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency to convert from.
    *   **to\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency to convert to.
    *   **price\_type** (_PriceType_) – The price type for the exchange rate.
*   **Return type:** float or `None`
*   **Raises:** **ValueError** – If price\_type is `LAST` or `MARK`.

#### greeks(self, InstrumentId instrument\_id)

Return the latest cached greeks for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID to get the greeks for.
*   **Returns:** The greeks for the given instrument ID.
*   **Return type:** GreeksData

#### has\_backing

If the cache has a database backing.

*   **Returns:** bool

#### has\_bars(self, BarType bar\_type) → bool

Return a value indicating whether the cache has bars for the given bar type.

*   **Parameters:** **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the bars.
*   **Return type:** bool

#### has\_index\_prices(self, InstrumentId instrument\_id) → bool

Return a value indicating whether the cache has index prices for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the index prices.
*   **Return type:** bool

#### has\_mark\_prices(self, InstrumentId instrument\_id) → bool

Return a value indicating whether the cache has mark prices for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the mark prices.
*   **Return type:** bool

#### has\_order\_book(self, InstrumentId instrument\_id) → bool

Return a value indicating whether the cache has an order book snapshot for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the order book snapshot.
*   **Return type:** bool

#### has\_quote\_ticks(self, InstrumentId instrument\_id) → bool

Return a value indicating whether the cache has quotes for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the ticks.
*   **Return type:** bool

#### has\_trade\_ticks(self, InstrumentId instrument\_id) → bool

Return a value indicating whether the cache has trades for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the ticks.
*   **Return type:** bool

#### heartbeat(self, datetime timestamp) → void

Add a heartbeat at the given timestamp.

*   **Parameters:** **timestamp** (_datetime_) – The timestamp for the heartbeat.

#### index\_price(self, InstrumentId instrument\_id, int index=0) → [IndexPriceUpdate](/docs/latest/api_reference/model/data#nautilus_trader.model.data.IndexPriceUpdate)

Return the index price for the given instrument ID at the given index (if found).

Last index price if no index specified.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the index price to get.
    *   **index** (_int_ _,_ _optional_) – The index for the index price to get.
*   **Returns:** If no index prices or no index price at index then returns `None`.
*   **Return type:** IndexPriceUpdate or `None`

#### index\_price\_count(self, InstrumentId instrument\_id) → int

The count of index prices for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the index prices.
*   **Return type:** int

#### index\_prices(self, InstrumentId instrument\_id) → list

Return index prices for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the mark prices to get.
*   **Return type:** list\[[IndexPriceUpdate](/docs/latest/api_reference/model/data#nautilus_trader.model.data.IndexPriceUpdate)\]

#### instrument(self, InstrumentId instrument\_id) → [Instrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)

Return the instrument corresponding to the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID of the instrument to return.
*   **Return type:** Instrument or `None`

#### instrument\_ids(self, Venue venue=None) → list

Return all instrument IDs held by the cache.

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue filter for the query.
*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### instruments(self, Venue venue=None, str underlying=None) → list

Return all instruments held by the cache.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue filter for the query.
    *   **underlying** (_str_ _,_ _optional_) – The underlying root symbol for the query.
*   **Return type:** list\[[Instrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)\]

#### is\_order\_closed(self, ClientOrderId client\_order\_id) → bool

Return a value indicating whether an order with the given ID is closed.

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to check.
*   **Return type:** bool

#### is\_order\_emulated(self, ClientOrderId client\_order\_id) → bool

Return a value indicating whether an order with the given ID is emulated.

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to check.
*   **Return type:** bool

#### is\_order\_inflight(self, ClientOrderId client\_order\_id) → bool

Return a value indicating whether an order with the given ID is in-flight.

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to check.
*   **Return type:** bool

#### is\_order\_open(self, ClientOrderId client\_order\_id) → bool

Return a value indicating whether an order with the given ID is open.

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to check.
*   **Return type:** bool

#### is\_order\_pending\_cancel\_local(self, ClientOrderId client\_order\_id) → bool

Return a value indicating whether an order with the given ID is pending cancel locally.

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to check.
*   **Return type:** bool

#### is\_position\_closed(self, PositionId position\_id) → bool

Return a value indicating whether a position with the given ID exists and is closed.

*   **Parameters:** **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID.
*   **Return type:** bool

#### is\_position\_open(self, PositionId position\_id) → bool

Return a value indicating whether a position with the given ID exists and is open.

*   **Parameters:** **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID.
*   **Return type:** bool

#### load\_account(self, AccountId account\_id) → Account

Load the account associated with the given account\_id (if found).

*   **Parameters:** **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID to load.
*   **Return type:** Account or `None`

#### load\_actor(self, Actor actor) → void

Load the state dictionary into the given actor.

*   **Parameters:** **actor** ([_Actor_](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) – The actor to load.

#### load\_instrument(self, InstrumentId instrument\_id) → [Instrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)

Load the instrument associated with the given instrument ID (if found).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID to load.
*   **Return type:** Instrument or `None`

#### load\_order(self, ClientOrderId client\_order\_id) → [Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)

Load the order associated with the given ID (if found).

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to load.
*   **Return type:** Order or `None`

#### load\_position(self, PositionId position\_id) → [Position](/docs/latest/api_reference/model/#nautilus_trader.model.Position)

Load the position associated with the given ID (if found).

*   **Parameters:** **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID to load.
*   **Return type:** Position or `None`

#### load\_strategy(self, Strategy strategy) → void

Load the state dictionary into the given strategy.

*   **Parameters:** **strategy** ([_Strategy_](/docs/latest/api_reference/trading#nautilus_trader.trading.Strategy)) – The strategy to load.

#### load\_synthetic(self, InstrumentId instrument\_id) → [SyntheticInstrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)

Load the synthetic instrument associated with the given instrument\_id (if found).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The synthetic instrument ID to load.
*   **Return type:** SyntheticInstrument or `None`
*   **Raises:** **ValueError** – If instrument\_id is not a synthetic instrument ID.

#### mark\_price(self, InstrumentId instrument\_id, int index=0) → [MarkPriceUpdate](/docs/latest/api_reference/model/data#nautilus_trader.model.data.MarkPriceUpdate)

Return the mark price for the given instrument ID at the given index (if found).

Last mark price if no index specified.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the mark price to get.
    *   **index** (_int_ _,_ _optional_) – The index for the mark price to get.
*   **Returns:** If no mark prices or no mark price at index then returns `None`.
*   **Return type:** MarkPriceUpdate or `None`

#### mark\_price\_count(self, InstrumentId instrument\_id) → int

The count of mark prices for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the mark prices.
*   **Return type:** int

#### mark\_prices(self, InstrumentId instrument\_id) → list

Return mark prices for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the mark prices to get.
*   **Return type:** list\[[MarkPriceUpdate](/docs/latest/api_reference/model/data#nautilus_trader.model.data.MarkPriceUpdate)\]

#### order(self, ClientOrderId client\_order\_id) → [Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)

Return the order matching the given client order ID (if found).

*   **Return type:** Order or `None`

#### order\_book(self, InstrumentId instrument\_id) → [OrderBook](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)

Return the order book for the given instrument ID (if found).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the order book to get.
*   **Returns:** If book not found for the instrument ID then returns `None`.
*   **Return type:** OrderBook or `None`

#### order\_exists(self, ClientOrderId client\_order\_id) → bool

Return a value indicating whether an order with the given ID exists.

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to check.
*   **Return type:** bool

#### order\_list(self, OrderListId order\_list\_id) → [OrderList](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.OrderList)

Return the order list matching the given order list ID (if found).

*   **Return type:** OrderList or `None`

#### order\_list\_exists(self, OrderListId order\_list\_id) → bool

Return a value indicating whether an order list with the given ID exists.

*   **Parameters:** **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId)) – The order list ID to check.
*   **Return type:** bool

#### order\_list\_ids(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Return all order list IDs.

*   **Return type:** set\[[OrderListId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId)\]

#### order\_lists(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → list

Return all order lists matching the given query filters.

_No particular order of list elements is guaranteed._

*   **Return type:** list\[[OrderList](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.OrderList)\]

#### orders(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → list

Return all orders matching the given query filters.

_No particular order of list elements is guaranteed._

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (OrderSide, default `NO_ORDER_SIDE` (no filter)) – The order side query filter.
*   **Return type:** list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### orders\_closed(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → list

Return all closed orders with the given query filters.

_No particular order of list elements is guaranteed._

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (OrderSide, default `NO_ORDER_SIDE` (no filter)) – The order side query filter.
*   **Return type:** list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### orders\_closed\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → int

Return the count of closed orders with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (OrderSide, default `NO_ORDER_SIDE` (no filter)) – The order side query filter.
*   **Return type:** int

#### orders\_emulated(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → list

Return all emulated orders with the given query filters.

_No particular order of list elements is guaranteed._

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (OrderSide, default `NO_ORDER_SIDE` (no filter)) – The order side query filter.
*   **Return type:** list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### orders\_emulated\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → int

Return the count of emulated orders with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (OrderSide, default `NO_ORDER_SIDE` (no filter)) – The order side query filter.
*   **Return type:** int

#### orders\_for\_exec\_algorithm(self, ExecAlgorithmId exec\_algorithm\_id, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → list

Return all execution algorithm orders for the given query filters.

*   **Parameters:**
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId)) – The execution algorithm ID.
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (OrderSide, default `NO_ORDER_SIDE` (no filter)) – The order side query filter.
*   **Return type:** list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### orders\_for\_exec\_spawn(self, ClientOrderId exec\_spawn\_id) → list

Return all orders for the given execution spawn ID (if found).

Will also include the primary (original) order.

*   **Parameters:** **exec\_spawn\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The execution algorithm spawning primary (original) client order ID.
*   **Return type:** list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### orders\_for\_position(self, PositionId position\_id) → list

Return all orders for the given position ID.

*   **Parameters:** **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID for the orders.
*   **Return type:** list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### orders\_inflight(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → list

Return all in-flight orders with the given query filters.

_No particular order of list elements is guaranteed._

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (OrderSide, default `NO_ORDER_SIDE` (no filter)) – The order side query filter.
*   **Return type:** list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### orders\_inflight\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → int

Return the count of in-flight orders with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (OrderSide, default `NO_ORDER_SIDE` (no filter)) – The order side query filter.
*   **Return type:** int

#### orders\_open(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → list

Return all open orders with the given query filters.

_No particular order of list elements is guaranteed._

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (OrderSide, default `NO_ORDER_SIDE` (no filter)) – The order side query filter.
*   **Return type:** list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### orders\_open\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → int

Return the count of open orders with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (OrderSide, default `NO_ORDER_SIDE` (no filter)) – The order side query filter.
*   **Return type:** int

#### orders\_total\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → int

Return the total count of orders with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (OrderSide, default `NO_ORDER_SIDE` (no filter)) – The order side query filter.
*   **Return type:** int

#### own\_ask\_orders(self, InstrumentId instrument\_id, set status=None, uint64\_t accepted\_buffer\_ns=0, uint64\_t ts\_now=0) → dict

Return own ask orders for the given instrument ID (if found).

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the own orders to get. Note this is the standard Cython InstrumentId.
    *   **status** (_set_ \*\[\*_OrderStatus_ _\]_ _,_ _optional_) – The order status to filter for. Empty price levels after filtering are excluded from the result.
    *   **accepted\_buffer\_ns** (_uint64\_t_ _,_ _optional_) – The minimum time in nanoseconds that must have elapsed since the order was accepted. Orders accepted less than this time ago will be filtered out.
    *   **ts\_now** (_uint64\_t_ _,_ _optional_) – The current time in nanoseconds. Required if accepted\_buffer\_ns > 0.
*   **Returns:** If own book not found for the instrument ID then returns `None`.
*   **Return type:** dict\[Decimal, list\[Order\]\] or `None`
*   **Raises:** **ValueError** – If accepted\_buffer\_ns > 0 and ts\_now == 0.

#### own\_bid\_orders(self, InstrumentId instrument\_id, set status=None, uint64\_t accepted\_buffer\_ns=0, uint64\_t ts\_now=0) → dict

Return own bid orders for the given instrument ID (if found).

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the own orders to get. Note this is the standard Cython InstrumentId.
    *   **status** (_set_ \*\[\*_OrderStatus_ _\]_ _,_ _optional_) – The order status to filter for. Empty price levels after filtering are excluded from the result.
    *   **accepted\_buffer\_ns** (_uint64\_t_ _,_ _optional_) – The minimum time in nanoseconds that must have elapsed since the order was accepted. Orders accepted less than this time ago will be filtered out.
    *   **ts\_now** (_uint64\_t_ _,_ _optional_) – The current time in nanoseconds. Required if accepted\_buffer\_ns > 0.
*   **Returns:** If own book not found for the instrument ID then returns `None`.
*   **Return type:** dict\[Decimal, list\[Order\]\] or `None`
*   **Raises:** **ValueError** – If accepted\_buffer\_ns > 0 and ts\_now == 0.

#### own\_order\_book(self, InstrumentId instrument\_id)

Return the own order book for the given instrument ID (if found).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the own order book to get. Note this is the standard Cython InstrumentId.
*   **Returns:** If own book not found for the instrument ID then returns `None`.
*   **Return type:** nautilus\_pyo3.OwnOrderBook or `None`

#### persist\_account\_events

If account state events are written to the backing database.

*   **Returns:** bool

#### position(self, PositionId position\_id) → [Position](/docs/latest/api_reference/model/#nautilus_trader.model.Position)

Return the position associated with the given ID (if found).

*   **Parameters:** **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID.
*   **Return type:** Position or `None`

#### position\_closed\_ids(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Return all closed position IDs with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
*   **Return type:** set\[[PositionId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)\]

#### position\_exists(self, PositionId position\_id) → bool

Return a value indicating whether a position with the given ID exists.

*   **Parameters:** **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID.
*   **Return type:** int

#### position\_for\_order(self, ClientOrderId client\_order\_id) → [Position](/docs/latest/api_reference/model/#nautilus_trader.model.Position)

Return the position associated with the given client order ID (if found).

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
*   **Return type:** Position or `None`

#### position\_id(self, ClientOrderId client\_order\_id) → [PositionId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)

Return the position ID associated with the given client order ID (if found).

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID associated with the position.
*   **Return type:** PositionId or `None`

#### position\_ids(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Return all position IDs with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
*   **Return type:** set\[[PositionId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)\]

#### position\_open\_ids(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Return all open position IDs with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
*   **Return type:** set\[[PositionId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)\]

#### position\_snapshot\_bytes(self, PositionId position\_id) → list

Return the raw pickled snapshot bytes for the given position ID.

*   **Parameters:** **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID to get snapshot bytes for.
*   **Returns:** The list of pickled snapshot bytes, or empty list if no snapshots exist.
*   **Return type:** list\[bytes\]

#### position\_snapshot\_ids(self, InstrumentId instrument\_id=None) → set

Return all position IDs for position snapshots with the given instrument filter.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
*   **Return type:** set\[[PositionId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)\]

#### position\_snapshots(self, PositionId position\_id=None) → list

Return all position snapshots with the given optional identifier filter.

*   **Parameters:** **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId) _,_ _optional_) – The position ID query filter.
*   **Return type:** list\[[Position](/docs/latest/api_reference/model/#nautilus_trader.model.Position)\]

#### positions(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, PositionSide side=PositionSide.NO\_POSITION\_SIDE) → list

Return all positions with the given query filters.

_No particular order of list elements is guaranteed._

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (PositionSide, default `NO_POSITION_SIDE` (no filter)) – The position side query filter.
*   **Return type:** list\[[Position](/docs/latest/api_reference/model/#nautilus_trader.model.Position)\]

#### positions\_closed(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → list

Return all closed positions with the given query filters.

_No particular order of list elements is guaranteed._

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
*   **Return type:** list\[[Position](/docs/latest/api_reference/model/#nautilus_trader.model.Position)\]

#### positions\_closed\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → int

Return the count of closed positions with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
*   **Return type:** int

#### positions\_open(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, PositionSide side=PositionSide.NO\_POSITION\_SIDE) → list

Return all open positions with the given query filters.

_No particular order of list elements is guaranteed._

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (PositionSide, default `NO_POSITION_SIDE` (no filter)) – The position side query filter.
*   **Return type:** list\[[Position](/docs/latest/api_reference/model/#nautilus_trader.model.Position)\]

#### positions\_open\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, PositionSide side=PositionSide.NO\_POSITION\_SIDE) → int

Return the count of open positions with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (PositionSide, default `NO_POSITION_SIDE` (no filter)) – The position side query filter.
*   **Return type:** int

#### positions\_total\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, PositionSide side=PositionSide.NO\_POSITION\_SIDE) → int

Return the total count of positions with the given query filters.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue ID query filter.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument ID query filter.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId) _,_ _optional_) – The strategy ID query filter.
    *   **side** (PositionSide, default `NO_POSITION_SIDE` (no filter)) – The position side query filter.
*   **Return type:** int

#### price(self, InstrumentId instrument\_id, PriceType price\_type) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the price for the given instrument ID and price type.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the price.
    *   **price\_type** (_PriceType_) – The price type for the query.
*   **Return type:** Price or `None`

#### prices(self, PriceType price\_type) → dict

Return a map of latest prices per instrument ID for the given price type.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the price.
    *   **price\_type** (_PriceType_) – The price type for the query.
*   **Returns:** Includes key value pairs for prices which exist.
*   **Return type:** dict\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)\]

#### purge\_account\_events(self, uint64\_t ts\_now, uint64\_t lookback\_secs=0, bool purge\_from\_database=False) → void

Purge all account state events which are outside the lookback window.

*   **Parameters:**
    *   **ts\_now** (_uint64\_t_) – The current UNIX timestamp (nanoseconds).
    *   **lookback\_secs** (_uint64\_t_ _,_ _default 0_) – The purge lookback window (seconds) from when the account state event occurred. Only events which are outside the lookback window will be purged. A value of 0 means purge all account state events.
    *   **purge\_from\_database** (_bool_ _,_ _default False_) – If purging operations will also delete from the backing database, in addition to the cache.

#### purge\_closed\_orders(self, uint64\_t ts\_now, uint64\_t buffer\_secs=0, bool purge\_from\_database=False) → void

Purge all closed orders from the cache.

*   **Parameters:**
    *   **ts\_now** (_uint64\_t_) – The current UNIX timestamp (nanoseconds).
    *   **buffer\_secs** (_uint64\_t_ _,_ _default 0_) – The purge buffer (seconds) from when the order was closed. Only orders that have been closed for at least this amount of time will be purged. A value of 0 means purge all closed orders regardless of when they were closed.
    *   **purge\_from\_database** (_bool_ _,_ _default False_) – If purging operations will also delete from the backing database, in addition to the cache.

#### purge\_closed\_positions(self, uint64\_t ts\_now, uint64\_t buffer\_secs=0, bool purge\_from\_database=False) → void

Purge all closed positions from the cache.

*   **Parameters:**
    *   **ts\_now** (_uint64\_t_) – The current UNIX timestamp (nanoseconds).
    *   **buffer\_secs** (_uint64\_t_ _,_ _default 0_) – The purge buffer (seconds) from when the position was closed. Only positions that have been closed for at least this amount of time will be purged. A value of 0 means purge all closed positions regardless of when they were closed.
    *   **purge\_from\_database** (_bool_ _,_ _default False_) – If purging operations will also delete from the backing database, in addition to the cache.

#### purge\_order(self, ClientOrderId client\_order\_id, bool purge\_from\_database=False) → void

Purge the order for the given client order ID from the cache (if found).

For safety, an order is prevented from being purged if it’s open.

*   **Parameters:**
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to purge.
    *   **purge\_from\_database** (_bool_ _,_ _default False_) – If purging operations will also delete from the backing database, in addition to the cache.

#### purge\_position(self, PositionId position\_id, bool purge\_from\_database=False) → void

Purge the position for the given position ID from the cache (if found).

For safety, a position is prevented from being purged if it’s open.

*   **Parameters:**
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID to purge.
    *   **purge\_from\_database** (_bool_ _,_ _default False_) – If purging operations will also delete from the backing database, in addition to the cache.

#### quote\_tick(self, InstrumentId instrument\_id, int index=0) → [QuoteTick](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)

Return the quote tick for the given instrument ID at the given index (if found).

Last quote tick if no index specified.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the tick to get.
    *   **index** (_int_ _,_ _optional_) – The index for the tick to get.
*   **Returns:** If no ticks or no tick at index then returns `None`.
*   **Return type:** QuoteTick or `None`

#### quote\_tick\_count(self, InstrumentId instrument\_id) → int

The count of quotes for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the ticks.
*   **Return type:** int

#### quote\_ticks(self, InstrumentId instrument\_id) → list

Return the quotes for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the ticks to get.
*   **Return type:** list\[[QuoteTick](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)\]

#### reset(self) → void

Reset the cache.

All stateful fields are reset to their initial value.

#### set\_mark\_xrate(self, Currency from\_currency, Currency to\_currency, double xrate) → void

Set the exchange rate based on mark price.

Will also set the inverse xrate automatically.

*   **Parameters:**
    *   **from\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The base currency for the exchange rate to set.
    *   **to\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The quote currency for the exchange rate to set.
    *   **xrate** (_double_) – The exchange rate based on mark price.
*   **Raises:** **ValueError** – If xrate is zero.

#### set\_specific\_venue(self, Venue venue) → void

Set a specific venue that the cache will use for subsequent account\_for\_venue calls.

Primarily for Interactive Brokers, a multi-venue brokerage where account updates are not tied to a single venue.

*   **Parameters:** **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The specific venue to set.

#### snapshot\_order\_state(self, Order order) → void

Snapshot the state dictionary for the given order.

This method will persist to the backing cache database.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to snapshot the state for.

#### snapshot\_position(self, Position position) → void

Snapshot the given position in its current state.

The position ID will be appended with a UUID v4 string.

*   **Parameters:** **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position)) – The position to snapshot.

#### snapshot\_position\_state(self, Position position, uint64\_t ts\_snapshot, Money unrealized\_pnl=None, bool open\_only=True) → void

Snapshot the state dictionary for the given position.

This method will persist to the backing cache database.

*   **Parameters:**
    *   **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position)) – The position to snapshot the state for.
    *   **ts\_snapshot** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the snapshot was taken.
    *   **unrealized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The current unrealized PnL for the position.
    *   **open\_only** (_bool_ _,_ _default True_) – If only open positions should be snapshot, this flag helps to avoid race conditions where a position is snapshot when no longer open.

#### strategy\_id\_for\_order(self, ClientOrderId client\_order\_id) → [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)

Return the strategy ID associated with the given ID (if found).

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID associated with the strategy.
*   **Return type:** StrategyId or `None`

#### strategy\_id\_for\_position(self, PositionId position\_id) → [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)

Return the strategy ID associated with the given ID (if found).

*   **Parameters:** **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID associated with the strategy.
*   **Return type:** StrategyId or `None`

#### strategy\_ids(self) → set

Return all strategy IDs.

*   **Return type:** set\[[StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)\]

#### synthetic(self, InstrumentId instrument\_id) → [SyntheticInstrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)

Return the synthetic instrument corresponding to the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID of the synthetic instrument to return.
*   **Return type:** SyntheticInstrument or `None`
*   **Raises:** **ValueError** – If instrument\_id is not a synthetic instrument ID.

#### synthetic\_ids(self) → list

Return all synthetic instrument IDs held by the cache.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### synthetics(self) → list

Return all synthetic instruments held by the cache.

*   **Return type:** list\[[SyntheticInstrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)\]

#### tick\_capacity

The caches tick capacity.

*   **Returns:** int

#### trade\_tick(self, InstrumentId instrument\_id, int index=0) → [TradeTick](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)

Return the trade tick for the given instrument ID at the given index (if found).

Last trade tick if no index specified.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the tick to get.
    *   **index** (_int_ _,_ _optional_) – The index for the tick to get.
*   **Returns:** If no ticks or no tick at index then returns `None`.
*   **Return type:** TradeTick or `None`

#### trade\_tick\_count(self, InstrumentId instrument\_id) → int

The count of trades for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the ticks.
*   **Return type:** int

#### trade\_ticks(self, InstrumentId instrument\_id) → list

Return trades for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the ticks to get.
*   **Return type:** list\[[TradeTick](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)\]

#### update\_account(self, Account account) → void

Update the given account in the cache.

*   **Parameters:** **account** (_The account to update_ \*(\*_from last event_ _)_ _._)

#### update\_actor(self, Actor actor) → void

Update the given actor state in the cache.

*   **Parameters:** **actor** ([_Actor_](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) – The actor to update.

#### update\_order(self, Order order) → void

Update the given order in the cache.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to update (from last event).

#### update\_order\_pending\_cancel\_local(self, Order order) → void

Update the given order as pending cancel locally.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to update.

#### update\_own\_order\_book(self, Order order) → void

Update the own order book for the given order.

Orders without prices (MARKET, etc.) are skipped as they cannot be represented in own books.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to update.

#### update\_position(self, Position position) → void

Update the given position in the cache.

*   **Parameters:** **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position)) – The position to update (from last event).

#### update\_strategy(self, Strategy strategy) → void

Update the given strategy state in the cache.

*   **Parameters:** **strategy** ([_Strategy_](/docs/latest/api_reference/trading#nautilus_trader.trading.Strategy)) – The strategy to update.

#### venue\_order\_id(self, ClientOrderId client\_order\_id) → [VenueOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)

Return the order ID matching the given client order ID (if found).

*   **Return type:** VenueOrderId or `None`

#### yield\_curve(self, str curve\_name)

Return the latest cached yield curve for the given curve name.

*   **Parameters:** **curve\_name** (_str_) – The name of the yield curve to get.
*   **Returns:** The interest rate curve for the given currency.
*   **Return type:** YieldCurveData

## Class: CacheDatabaseAdapter

Bases: `CacheDatabaseFacade`

CacheDatabaseAdapter(TraderId trader\_id, UUID4 instance\_id, Serializer serializer, config: CacheConfig | None = None) -> None

Provides a generic cache database adapter.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID for the adapter.
    *   **instance\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The instance ID for the adapter.
    *   **serializer** ([_Serializer_](/docs/latest/api_reference/serialization#nautilus_trader.serialization.base.Serializer)) – The serializer for database operations.
    *   **config** ([_CacheConfig_](/docs/latest/api_reference/config#nautilus_trader.cache.config.CacheConfig) _,_ _optional_) – The configuration for the instance.
*   **Raises:** **TypeError** – If config is not of type CacheConfig.

#### WARNING

Redis can only accurately store int64 types to 17 digits of precision. Therefore nanosecond timestamp int64’s with 19 digits will lose 2 digits of precision when persisted. One way to solve this is to ensure the serializer converts timestamp int64’s to strings on the way into Redis, and converts timestamp strings back to int64’s on the way out. One way to achieve this is to set the timestamps\_as\_str flag to true for the MsgSpecSerializer, as per the default implementations for both TradingNode and BacktestEngine.

#### add(self, str key, bytes value) → void

Add the given general object value to the database.

*   **Parameters:**
    *   **key** (_str_) – The key to write to.
    *   **value** (_bytes_) – The object value.

#### add\_account(self, Account account) → void

Add the given account to the database.

*   **Parameters:** **account** (_Account_) – The account to add.

#### add\_currency(self, Currency currency) → void

Add the given currency to the database.

*   **Parameters:** **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency to add.

#### add\_instrument(self, Instrument instrument) → void

Add the given instrument to the database.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument to add.

#### add\_order(self, Order order, PositionId position\_id=None, ClientId client\_id=None) → void

Add the given order to the database.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to add.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId) _,_ _optional_) – The position ID to associate with this order.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The execution client ID to associate with this order.

#### add\_position(self, Position position) → void

Add the given position to the database.

*   **Parameters:** **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position)) – The position to add.

#### add\_synthetic(self, SyntheticInstrument synthetic) → void

Add the given synthetic instrument to the database.

*   **Parameters:** **synthetic** ([_SyntheticInstrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)) – The synthetic instrument to add.

#### close(self) → void

Close the backing database adapter.

#### delete\_account\_event(self, AccountId account\_id, str event\_id) → void

Delete the given account event from the database.

*   **Parameters:**
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID to delete events for.
    *   **event\_id** (_str_) – The event ID to delete.

#### delete\_actor(self, ComponentId component\_id) → void

Delete the given actor from the database.

*   **Parameters:** **component\_id** ([_ComponentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) – The ID of the actor state dictionary to delete.

#### delete\_order(self, ClientOrderId client\_order\_id) → void

Delete the given order from the database.

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to delete.

#### delete\_position(self, PositionId position\_id) → void

Delete the given position from the database.

*   **Parameters:** **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID to delete.

#### delete\_strategy(self, StrategyId strategy\_id) → void

Delete the given strategy from the database.

*   **Parameters:** **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The ID of the strategy state dictionary to delete.

#### flush(self) → void

Flush the database which clears all data.

#### heartbeat(self, datetime timestamp) → void

Add a heartbeat at the given timestamp.

*   **Parameters:** **timestamp** (_datetime_) – The timestamp for the heartbeat.

#### index\_order\_position(self, ClientOrderId client\_order\_id, PositionId position\_id) → void

Add an index entry for the given client\_order\_id to position\_id.

*   **Parameters:**
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to index.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID to index.

#### index\_venue\_order\_id(self, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id) → void

Add an index entry for the given venue\_order\_id to client\_order\_id.

*   **Parameters:**
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to index.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID to index.

#### keys(self, str pattern='\*') → list

Return all keys in the database matching the given pattern.

*   **Parameters:** **pattern** (_str_ _,_ _default '\*'_) – The glob-style pattern to match against the keys in the database.
*   **Return type:** list\[str\]
*   **Raises:** **ValueError** – If pattern is not a valid string.

#### WARNING

Using the default ‘\*’ pattern string can have serious performance implications and can take a long time to execute if many keys exist in the database. This operation can lead to high memory and CPU usage, and should be used with caution, especially in production environments.

#### load(self) → dict

Load all general objects from the database using bulk loading for efficiency.

*   **Return type:** dict\[str, bytes\]

#### load\_account(self, AccountId account\_id) → Account

Load the account associated with the given account ID (if found).

*   **Parameters:** **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID to load.
*   **Return type:** Account or `None`

#### load\_accounts(self) → dict

Load all accounts from the database.

*   **Return type:** dict\[[AccountId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId), Account\]

#### load\_actor(self, ComponentId component\_id) → dict

Load the state for the given actor.

*   **Parameters:** **component\_id** ([_ComponentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) – The ID of the actor state dictionary to load.
*   **Return type:** dict\[str, Any\]

#### load\_all(self) → dict

Load all cache data from the database.

*   **Returns:** A dictionary containing all cache data organized by category.
*   **Return type:** dict\[str, dict\]

#### load\_currencies(self) → dict

Load all currencies from the database using bulk loading for efficiency.

*   **Return type:** dict\[str, [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)\]

#### load\_currency(self, str code) → [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)

Load the currency associated with the given currency code (if found).

*   **Parameters:** **code** (_str_) – The currency code to load.
*   **Return type:** Currency or `None`

#### load\_index\_order\_client(self) → dict

Load the order to execution client index from the database.

*   **Return type:** dict\[[ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId), [ClientId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)\]

#### load\_index\_order\_position(self) → dict

Load the order to position index from the database.

*   **Return type:** dict\[[ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId), [PositionId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)\]

#### load\_instrument(self, InstrumentId instrument\_id) → [Instrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)

Load the instrument associated with the given instrument ID (if found).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID to load.
*   **Return type:** Instrument or `None`

#### load\_instruments(self) → dict

Load all instruments from the database using bulk loading for efficiency.

*   **Return type:** dict\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), [Instrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)\]

#### load\_order(self, ClientOrderId client\_order\_id) → [Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)

Load the order associated with the given client order ID (if found).

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to load.
*   **Return type:** Order or `None`

#### load\_orders(self) → dict

Load all orders from the database.

*   **Return type:** dict\[[ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId), [Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### load\_position(self, PositionId position\_id) → [Position](/docs/latest/api_reference/model/#nautilus_trader.model.Position)

Load the position associated with the given ID (if found).

*   **Parameters:** **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)) – The position ID to load.
*   **Return type:** Position or `None`

#### load\_positions(self) → dict

Load all positions from the database.

*   **Return type:** dict\[[PositionId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId), [Position](/docs/latest/api_reference/model/#nautilus_trader.model.Position)\]

#### load\_strategy(self, StrategyId strategy\_id) → dict

Load the state for the given strategy.

*   **Parameters:** **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The ID of the strategy state dictionary to load.
*   **Return type:** dict\[str, bytes\]

#### load\_synthetic(self, InstrumentId instrument\_id) → [SyntheticInstrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)

Load the synthetic instrument associated with the given synthetic instrument ID (if found).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The synthetic instrument ID to load.
*   **Return type:** SyntheticInstrument or `None`
*   **Raises:** **ValueError** – If instrument\_id is not for a synthetic instrument.

#### load\_synthetics(self) → dict

Load all synthetic instruments from the database using bulk loading for efficiency.

*   **Return type:** dict\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), [SyntheticInstrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)\]

#### snapshot\_order\_state(self, Order order) → void

Snapshot the state of the given order.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order for the state snapshot.

#### snapshot\_position\_state(self, Position position, uint64\_t ts\_snapshot, Money unrealized\_pnl=None) → void

Snapshot the state of the given position.

*   **Parameters:**
    *   **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position)) – The position for the state snapshot.
    *   **ts\_snapshot** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the snapshot was taken.
    *   **unrealized\_pnl** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The unrealized PnL for the state snapshot.

#### update\_account(self, Account account) → void

Update the given account in the database.

*   **Parameters:** **account** (_The account to update_ \*(\*_from last event_ _)_ _._)

#### update\_actor(self, Actor actor) → void

Update the given actor state in the database.

*   **Parameters:** **actor** ([_Actor_](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) – The actor to update.

#### update\_order(self, Order order) → void

Update the given order in the database.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to update (from last event).

#### update\_position(self, Position position) → void

Update the given position in the database.

*   **Parameters:** **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position)) – The position to update (from last event).

#### update\_strategy(self, Strategy strategy) → void

Update the given strategy state in the database.

*   **Parameters:** **strategy** ([_Strategy_](/docs/latest/api_reference/trading#nautilus_trader.trading.Strategy)) – The strategy to update.

## Class: CacheFacade

Bases: `object`

Provides a read-only facade for the common Cache.

#### account(self, AccountId account\_id) → Account

Abstract method (implement in subclass).

#### account\_for\_venue(self, Venue venue) → Account

Abstract method (implement in subclass).

#### account\_id(self, Venue venue) → [AccountId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)

Abstract method (implement in subclass).

#### accounts(self) → list

Abstract method (implement in subclass).

#### actor\_ids(self) → set

Abstract method (implement in subclass).

#### add(self, str key, bytes value) → void

Abstract method (implement in subclass).

#### add\_greeks(self, greeks) → void

Abstract method (implement in subclass).

#### add\_yield\_curve(self, yield\_curve) → void

Abstract method (implement in subclass).

#### bar(self, BarType bar\_type, int index=0) → [Bar](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)

Abstract method (implement in subclass).

#### bar\_count(self, BarType bar\_type) → int

Abstract method (implement in subclass).

#### bars(self, BarType bar\_type) → list

Abstract method (implement in subclass).

#### book\_update\_count(self, InstrumentId instrument\_id) → int

Abstract method (implement in subclass).

#### clear\_mark\_xrate(self, Currency from\_currency, Currency to\_currency) → void

Abstract method (implement in subclass).

#### clear\_mark\_xrates(self) → void

Abstract method (implement in subclass).

#### client\_id(self, ClientOrderId client\_order\_id) → [ClientId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)

Abstract method (implement in subclass).

#### client\_order\_id(self, VenueOrderId venue\_order\_id) → [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)

Abstract method (implement in subclass).

#### client\_order\_ids(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Abstract method (implement in subclass).

#### client\_order\_ids\_closed(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Abstract method (implement in subclass).

#### client\_order\_ids\_emulated(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Abstract method (implement in subclass).

#### client\_order\_ids\_inflight(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Abstract method (implement in subclass).

#### client\_order\_ids\_open(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Abstract method (implement in subclass).

#### exec\_algorithm\_ids(self) → set

Abstract method (implement in subclass).

#### exec\_spawn\_total\_filled\_qty(self, ClientOrderId exec\_spawn\_id, bool active\_only=False) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Abstract method (implement in subclass).

#### exec\_spawn\_total\_leaves\_qty(self, ClientOrderId exec\_spawn\_id, bool active\_only=False) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Abstract method (implement in subclass).

#### exec\_spawn\_total\_quantity(self, ClientOrderId exec\_spawn\_id, bool active\_only=False) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Abstract method (implement in subclass).

#### funding\_rate(self, InstrumentId instrument\_id) → [FundingRateUpdate](/docs/latest/api_reference/model/data#nautilus_trader.model.data.FundingRateUpdate)

Abstract method (implement in subclass).

#### get(self, str key) → bytes

Abstract method (implement in subclass).

#### get\_mark\_xrate(self, Currency from\_currency, Currency to\_currency)

Abstract method (implement in subclass).

#### get\_xrate(self, Venue venue, Currency from\_currency, Currency to\_currency, PriceType price\_type=PriceType.MID)

Abstract method (implement in subclass).

#### greeks(self, InstrumentId instrument\_id)

Abstract method (implement in subclass).

#### has\_bars(self, BarType bar\_type) → bool

Abstract method (implement in subclass).

#### has\_index\_prices(self, InstrumentId instrument\_id) → bool

Abstract method (implement in subclass).

#### has\_mark\_prices(self, InstrumentId instrument\_id) → bool

Abstract method (implement in subclass).

#### has\_order\_book(self, InstrumentId instrument\_id) → bool

Abstract method (implement in subclass).

#### has\_quote\_ticks(self, InstrumentId instrument\_id) → bool

Abstract method (implement in subclass).

#### has\_trade\_ticks(self, InstrumentId instrument\_id) → bool

Abstract method (implement in subclass).

#### index\_price(self, InstrumentId instrument\_id, int index=0) → [IndexPriceUpdate](/docs/latest/api_reference/model/data#nautilus_trader.model.data.IndexPriceUpdate)

Abstract method (implement in subclass).

#### index\_price\_count(self, InstrumentId instrument\_id) → int

Abstract method (implement in subclass).

#### index\_prices(self, InstrumentId instrument\_id) → list

Abstract method (implement in subclass).

#### instrument(self, InstrumentId instrument\_id) → [Instrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)

Abstract method (implement in subclass).

#### instrument\_ids(self, Venue venue=None) → list

Abstract method (implement in subclass).

#### instruments(self, Venue venue=None, str underlying=None) → list

Abstract method (implement in subclass).

#### is\_order\_closed(self, ClientOrderId client\_order\_id) → bool

Abstract method (implement in subclass).

#### is\_order\_emulated(self, ClientOrderId client\_order\_id) → bool

Abstract method (implement in subclass).

#### is\_order\_inflight(self, ClientOrderId client\_order\_id) → bool

Abstract method (implement in subclass).

#### is\_order\_open(self, ClientOrderId client\_order\_id) → bool

Abstract method (implement in subclass).

#### is\_order\_pending\_cancel\_local(self, ClientOrderId client\_order\_id) → bool

Abstract method (implement in subclass).

#### is\_position\_closed(self, PositionId position\_id) → bool

Abstract method (implement in subclass).

#### is\_position\_open(self, PositionId position\_id) → bool

Abstract method (implement in subclass).

#### mark\_price(self, InstrumentId instrument\_id, int index=0) → [MarkPriceUpdate](/docs/latest/api_reference/model/data#nautilus_trader.model.data.MarkPriceUpdate)

Abstract method (implement in subclass).

#### mark\_price\_count(self, InstrumentId instrument\_id) → int

Abstract method (implement in subclass).

#### mark\_prices(self, InstrumentId instrument\_id) → list

Abstract method (implement in subclass).

#### order(self, ClientOrderId client\_order\_id) → [Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)

Abstract method (implement in subclass).

#### order\_book(self, InstrumentId instrument\_id) → [OrderBook](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)

Abstract method (implement in subclass).

#### order\_exists(self, ClientOrderId client\_order\_id) → bool

Abstract method (implement in subclass).

#### order\_list(self, OrderListId order\_list\_id) → [OrderList](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.OrderList)

Abstract method (implement in subclass).

#### order\_list\_exists(self, OrderListId order\_list\_id) → bool

Abstract method (implement in subclass).

#### order\_list\_ids(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Abstract method (implement in subclass).

#### order\_lists(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → list

Abstract method (implement in subclass).

#### orders(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → list

Abstract method (implement in subclass).

#### orders\_closed(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → list

Abstract method (implement in subclass).

#### orders\_closed\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → int

Abstract method (implement in subclass).

#### orders\_emulated(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → list

Abstract method (implement in subclass).

#### orders\_emulated\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → int

Abstract method (implement in subclass).

#### orders\_for\_exec\_algorithm(self, ExecAlgorithmId exec\_algorithm\_id, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → list

Abstract method (implement in subclass).

#### orders\_for\_exec\_spawn(self, ClientOrderId exec\_spawn\_id) → list

Abstract method (implement in subclass).

#### orders\_for\_position(self, PositionId position\_id) → list

Abstract method (implement in subclass).

#### orders\_inflight(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → list

Abstract method (implement in subclass).

#### orders\_inflight\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → int

Abstract method (implement in subclass).

#### orders\_open(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → list

Abstract method (implement in subclass).

#### orders\_open\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → int

Abstract method (implement in subclass).

#### orders\_total\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, OrderSide side=OrderSide.NO\_ORDER\_SIDE) → int

Abstract method (implement in subclass).

#### own\_ask\_orders(self, InstrumentId instrument\_id, set status=None, uint64\_t accepted\_buffer\_ns=0, uint64\_t ts\_now=0) → dict

Abstract method (implement in subclass).

#### own\_bid\_orders(self, InstrumentId instrument\_id, set status=None, uint64\_t accepted\_buffer\_ns=0, uint64\_t ts\_now=0) → dict

Abstract method (implement in subclass).

#### own\_order\_book(self, InstrumentId instrument\_id)

Abstract method (implement in subclass).

#### position(self, PositionId position\_id) → [Position](/docs/latest/api_reference/model/#nautilus_trader.model.Position)

Abstract method (implement in subclass).

#### position\_closed\_ids(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Abstract method (implement in subclass).

#### position\_exists(self, PositionId position\_id) → bool

Abstract method (implement in subclass).

#### position\_for\_order(self, ClientOrderId client\_order\_id) → [Position](/docs/latest/api_reference/model/#nautilus_trader.model.Position)

Abstract method (implement in subclass).

#### position\_id(self, ClientOrderId client\_order\_id) → [PositionId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)

Abstract method (implement in subclass).

#### position\_ids(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Abstract method (implement in subclass).

#### position\_open\_ids(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → set

Abstract method (implement in subclass).

#### position\_snapshot\_bytes(self, PositionId position\_id) → list

Abstract method (implement in subclass).

#### position\_snapshot\_ids(self, InstrumentId instrument\_id=None) → set

Abstract method (implement in subclass).

#### position\_snapshots(self, PositionId position\_id=None) → list

Abstract method (implement in subclass).

#### positions(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, PositionSide side=PositionSide.NO\_POSITION\_SIDE) → list

Abstract method (implement in subclass).

#### positions\_closed(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → list

Abstract method (implement in subclass).

#### positions\_closed\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None) → int

Abstract method (implement in subclass).

#### positions\_open(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, PositionSide side=PositionSide.NO\_POSITION\_SIDE) → list

Abstract method (implement in subclass).

#### positions\_open\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, PositionSide side=PositionSide.NO\_POSITION\_SIDE) → int

Abstract method (implement in subclass).

#### positions\_total\_count(self, Venue venue=None, InstrumentId instrument\_id=None, StrategyId strategy\_id=None, PositionSide side=PositionSide.NO\_POSITION\_SIDE) → int

Abstract method (implement in subclass).

#### price(self, InstrumentId instrument\_id, PriceType price\_type) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Abstract method (implement in subclass).

#### prices(self, PriceType price\_type) → dict

Abstract method (implement in subclass).

#### quote\_tick(self, InstrumentId instrument\_id, int index=0) → [QuoteTick](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)

Abstract method (implement in subclass).

#### quote\_tick\_count(self, InstrumentId instrument\_id) → int

Abstract method (implement in subclass).

#### quote\_ticks(self, InstrumentId instrument\_id) → list

Abstract method (implement in subclass).

#### set\_mark\_xrate(self, Currency from\_currency, Currency to\_currency, double xrate) → void

Abstract method (implement in subclass).

#### set\_specific\_venue(self, Venue venue) → void

Abstract method (implement in subclass).

#### strategy\_id\_for\_order(self, ClientOrderId client\_order\_id) → [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)

Abstract method (implement in subclass).

#### strategy\_id\_for\_position(self, PositionId position\_id) → [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)

Abstract method (implement in subclass).

#### strategy\_ids(self) → set

Abstract method (implement in subclass).

#### synthetic(self, InstrumentId instrument\_id) → [SyntheticInstrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)

Abstract method (implement in subclass).

#### synthetic\_ids(self) → list

Abstract method (implement in subclass).

#### synthetics(self) → list

Abstract method (implement in subclass).

#### trade\_tick(self, InstrumentId instrument\_id, int index=0) → [TradeTick](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)

Abstract method (implement in subclass).

#### trade\_tick\_count(self, InstrumentId instrument\_id) → int

Abstract method (implement in subclass).

#### trade\_ticks(self, InstrumentId instrument\_id) → list

Abstract method (implement in subclass).

#### venue\_order\_id(self, ClientOrderId client\_order\_id) → [VenueOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)

Abstract method (implement in subclass).

#### yield\_curve(self, str curve\_name)

Abstract method (implement in subclass).

---

