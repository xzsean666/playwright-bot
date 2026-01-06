

# Backtest

The backtest subpackage groups components relating to backtesting.

This module provides a data client for backtesting.

## Class: BacktestDataClient

Bases: [`DataClient`](/docs/latest/api_reference/data#nautilus_trader.data.client.DataClient)

BacktestDataClient(ClientId client\_id, MessageBus msgbus, Cache cache, Clock clock, config: NautilusConfig | None = None) -> None

Provides an implementation of DataClient for backtesting.

*   **Parameters:**
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)) – The data client ID.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the client.
    *   **cache** ([_Cache_](/docs/latest/api_reference/cache#nautilus_trader.cache.Cache)) – The cache for the client.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the client.
    *   **config** ([_NautilusConfig_](/docs/latest/api_reference/config#nautilus_trader.common.config.NautilusConfig) _,_ _optional_) – The configuration for the instance.

#### degrade(self) → void

Degrade the component.

While executing on\_degrade() any exception will be logged and reraised, then the component will remain in a `DEGRADING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### dispose(self) → void

Dispose of the component.

While executing on\_dispose() any exception will be logged and reraised, then the component will remain in a `DISPOSING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### fault(self) → void

Fault the component.

Calling this method multiple times has the same effect as calling it once (it is idempotent). Once called, it cannot be reversed, and no other methods should be called on this instance.

While executing on\_fault() any exception will be logged and reraised, then the component will remain in a `FAULTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the components class.

*   **Return type:** str

#### id

The components ID.

*   **Returns:** ComponentId

#### is\_connected

If the client is connected.

*   **Returns:** bool

#### is\_degraded

bool

Return whether the current component state is `DEGRADED`.

*   **Return type:** bool
*   **Type:** Component.is\_degraded

#### is\_disposed

bool

Return whether the current component state is `DISPOSED`.

*   **Return type:** bool
*   **Type:** Component.is\_disposed

#### is\_faulted

bool

Return whether the current component state is `FAULTED`.

*   **Return type:** bool
*   **Type:** Component.is\_faulted

#### is\_initialized

bool

Return whether the component has been initialized (component.state >= `INITIALIZED`).

*   **Return type:** bool
*   **Type:** Component.is\_initialized

#### is\_running

bool

Return whether the current component state is `RUNNING`.

*   **Return type:** bool
*   **Type:** Component.is\_running

#### is\_stopped

bool

Return whether the current component state is `STOPPED`.

*   **Return type:** bool
*   **Type:** Component.is\_stopped

#### request(self, RequestData request) → void

#### reset(self) → void

Reset the component.

All stateful fields are reset to their initial value.

While executing on\_reset() any exception will be logged and reraised, then the component will remain in a `RESETTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### resume(self) → void

Resume the component.

While executing on\_resume() any exception will be logged and reraised, then the component will remain in a `RESUMING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### shutdown\_system(self, str reason=None) → void

Initiate a system-wide shutdown by generating and publishing a ShutdownSystem command.

The command is handled by the system’s NautilusKernel, which will invoke either stop (synchronously) or stop\_async (asynchronously) depending on the execution context and the presence of an active event loop.

*   **Parameters:** **reason** (_str_ _,_ _optional_) – The reason for issuing the shutdown command.

#### start(self) → void

Start the component.

While executing on\_start() any exception will be logged and reraised, then the component will remain in a `STARTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### state

ComponentState

Return the components current state.

*   **Return type:** ComponentState
*   **Type:** Component.state

#### stop(self) → void

Stop the component.

While executing on\_stop() any exception will be logged and reraised, then the component will remain in a `STOPPING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### subscribe(self, SubscribeData command) → void

#### subscribed\_custom\_data(self) → list

Return the custom data types subscribed to.

*   **Return type:** list\[[DataType](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)\]

#### trader\_id

The trader ID associated with the component.

*   **Returns:** TraderId

#### type

The components type.

*   **Returns:** type

#### unsubscribe(self, UnsubscribeData command) → void

#### venue

The clients venue ID (if applicable).

*   **Returns:** Venue or `None`

## Class: BacktestMarketDataClient

Bases: [`MarketDataClient`](/docs/latest/api_reference/data#nautilus_trader.data.client.MarketDataClient)

BacktestMarketDataClient(ClientId client\_id, MessageBus msgbus, Cache cache, Clock clock)

Provides an implementation of MarketDataClient for backtesting.

*   **Parameters:**
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)) – The data client ID.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the client.
    *   **cache** ([_Cache_](/docs/latest/api_reference/cache#nautilus_trader.cache.Cache)) – The cache for the client.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the client.

#### degrade(self) → void

Degrade the component.

While executing on\_degrade() any exception will be logged and reraised, then the component will remain in a `DEGRADING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### dispose(self) → void

Dispose of the component.

While executing on\_dispose() any exception will be logged and reraised, then the component will remain in a `DISPOSING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### fault(self) → void

Fault the component.

Calling this method multiple times has the same effect as calling it once (it is idempotent). Once called, it cannot be reversed, and no other methods should be called on this instance.

While executing on\_fault() any exception will be logged and reraised, then the component will remain in a `FAULTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the components class.

*   **Return type:** str

#### id

The components ID.

*   **Returns:** ComponentId

#### is\_connected

If the client is connected.

*   **Returns:** bool

#### is\_degraded

bool

Return whether the current component state is `DEGRADED`.

*   **Return type:** bool
*   **Type:** Component.is\_degraded

#### is\_disposed

bool

Return whether the current component state is `DISPOSED`.

*   **Return type:** bool
*   **Type:** Component.is\_disposed

#### is\_faulted

bool

Return whether the current component state is `FAULTED`.

*   **Return type:** bool
*   **Type:** Component.is\_faulted

#### is\_initialized

bool

Return whether the component has been initialized (component.state >= `INITIALIZED`).

*   **Return type:** bool
*   **Type:** Component.is\_initialized

#### is\_running

bool

Return whether the current component state is `RUNNING`.

*   **Return type:** bool
*   **Type:** Component.is\_running

#### is\_stopped

bool

Return whether the current component state is `STOPPED`.

*   **Return type:** bool
*   **Type:** Component.is\_stopped

#### request(self, RequestData request) → void

Request data for the given data type.

*   **Parameters:** **request** ([_RequestData_](/docs/latest/api_reference/data#nautilus_trader.data.messages.RequestData)) – The message for the data request.

#### request\_bars(self, RequestBars request) → void

#### request\_instrument(self, RequestInstrument request) → void

#### request\_instruments(self, RequestInstruments request) → void

#### request\_order\_book\_snapshot(self, RequestOrderBookSnapshot request) → void

#### request\_quote\_ticks(self, RequestQuoteTicks request) → void

#### request\_trade\_ticks(self, RequestTradeTicks request) → void

#### reset(self) → void

Reset the component.

All stateful fields are reset to their initial value.

While executing on\_reset() any exception will be logged and reraised, then the component will remain in a `RESETTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### resume(self) → void

Resume the component.

While executing on\_resume() any exception will be logged and reraised, then the component will remain in a `RESUMING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### shutdown\_system(self, str reason=None) → void

Initiate a system-wide shutdown by generating and publishing a ShutdownSystem command.

The command is handled by the system’s NautilusKernel, which will invoke either stop (synchronously) or stop\_async (asynchronously) depending on the execution context and the presence of an active event loop.

*   **Parameters:** **reason** (_str_ _,_ _optional_) – The reason for issuing the shutdown command.

#### start(self) → void

Start the component.

While executing on\_start() any exception will be logged and reraised, then the component will remain in a `STARTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### state

ComponentState

Return the components current state.

*   **Return type:** ComponentState
*   **Type:** Component.state

#### stop(self) → void

Stop the component.

While executing on\_stop() any exception will be logged and reraised, then the component will remain in a `STOPPING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### subscribe(self, SubscribeData command) → void

#### subscribe\_bars(self, SubscribeBars command) → void

#### subscribe\_funding\_rates(self, SubscribeFundingRates command) → void

#### subscribe\_index\_prices(self, SubscribeIndexPrices command) → void

#### subscribe\_instrument(self, SubscribeInstrument command) → void

#### subscribe\_instrument\_close(self, SubscribeInstrumentClose command) → void

#### subscribe\_instrument\_status(self, SubscribeInstrumentStatus command) → void

#### subscribe\_instruments(self, SubscribeInstruments command) → void

#### subscribe\_mark\_prices(self, SubscribeMarkPrices command) → void

#### subscribe\_order\_book\_deltas(self, SubscribeOrderBook command) → void

#### subscribe\_order\_book\_depth(self, SubscribeOrderBook command) → void

#### subscribe\_order\_book\_snapshots(self, SubscribeOrderBook command) → void

#### subscribe\_quote\_ticks(self, SubscribeQuoteTicks command) → void

#### subscribe\_trade\_ticks(self, SubscribeTradeTicks command) → void

#### subscribed\_bars(self) → list

Return the bar types subscribed to.

*   **Return type:** list\[[BarType](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)\]

#### subscribed\_custom\_data(self) → list

Return the custom data types subscribed to.

*   **Return type:** list\[[DataType](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)\]

#### subscribed\_funding\_rates(self) → list

Return the funding rate update instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_index\_prices(self) → list

Return the index price update instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_instrument\_close(self) → list

Return the instrument closes subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_instrument\_status(self) → list

Return the status update instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_instruments(self) → list

Return the instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_mark\_prices(self) → list

Return the mark price update instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_order\_book\_deltas(self) → list

Return the order book delta instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_order\_book\_snapshots(self) → list

Return the order book snapshot instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_quote\_ticks(self) → list

Return the quote tick instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_trade\_ticks(self) → list

Return the trade tick instruments subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### trader\_id

The trader ID associated with the component.

*   **Returns:** TraderId

#### type

The components type.

*   **Returns:** type

#### unsubscribe(self, UnsubscribeData command) → void

#### unsubscribe\_bars(self, UnsubscribeBars command) → void

#### unsubscribe\_funding\_rates(self, UnsubscribeFundingRates command) → void

#### unsubscribe\_index\_prices(self, UnsubscribeIndexPrices command) → void

#### unsubscribe\_instrument(self, UnsubscribeInstrument command) → void

#### unsubscribe\_instrument\_close(self, UnsubscribeInstrumentClose command) → void

#### unsubscribe\_instrument\_status(self, UnsubscribeInstrumentStatus command) → void

#### unsubscribe\_instruments(self, UnsubscribeInstruments command) → void

#### unsubscribe\_mark\_prices(self, UnsubscribeMarkPrices command) → void

#### unsubscribe\_order\_book\_deltas(self, UnsubscribeOrderBook command) → void

#### unsubscribe\_order\_book\_depth(self, UnsubscribeOrderBook command) → void

#### unsubscribe\_order\_book\_snapshots(self, UnsubscribeOrderBook command) → void

#### unsubscribe\_quote\_ticks(self, UnsubscribeQuoteTicks command) → void

#### unsubscribe\_trade\_ticks(self, UnsubscribeTradeTicks command) → void

#### venue

The clients venue ID (if applicable).

*   **Returns:** Venue or `None`

## Class: BacktestDataIterator

Bases: `object`

BacktestDataIterator() -> None

Time-ordered multiplexer for historical `Data` streams in backtesting.

The iterator efficiently manages multiple data streams and yields `Data` objects in strict chronological order based on their `ts_init` timestamps. It supports both static data lists and dynamic data generators for streaming large datasets.

**Architecture:**

*   **Single-stream optimization**: When exactly one stream is loaded, uses a fast array walk for optimal performance.
*   **Multi-stream merging**: With two or more streams, employs a binary min-heap to perform efficient k-way merge sorting.
*   **Dynamic streaming**: Supports Python generators that yield data chunks on-demand, enabling processing of datasets larger than available memory.

**Stream Priority:**

Streams can be assigned different priorities using the `append_data` parameter:

*   `append_data=True` (default): Lower priority, processed after existing streams
*   `append_data=False`: Higher priority, processed before existing streams

When multiple data points have identical timestamps, higher priority streams are yielded first.

**Performance Characteristics:**

*   **Memory efficient**: Dynamic generators load data incrementally
*   **Time complexity**: O(log n) per item for n streams (heap operations)
*   **Space complexity**: O(k) where k is the total number of active data points across all streams at any given time

#### SEE ALSO

[`BacktestEngine.add_data`](#nautilus_trader.backtest.engine.BacktestEngine.add_data) : Add static data to the backtest engine

[`BacktestEngine.add_data_iterator`](#nautilus_trader.backtest.engine.BacktestEngine.add_data_iterator) : Add streaming data generators

#### add\_data(self, str data\_name, list data, bool append\_data=True, bool presorted=False) → None

Add (or replace) a named data list for static data loading.

If a stream with the same `data_name` already exists, it will be replaced with the new data.

*   **Parameters:**
    *   **data\_name** (_str_) – Unique identifier for the data stream.
    *   **data** (_list_ _\[_[_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data) _\]_) – Data instances to add. Must be pre-sorted by ts\_init if `presorted=True`.
    *   **append\_data** (bool, default `True`) – Controls stream priority for timestamp ties: `True` – lower priority (appended). `False` – higher priority (prepended).
    *   **presorted** (bool, default `False`) – If `True`, assumes the data is already sorted by ts\_init and skips internal sorting for better performance. If `False` (default), the data will be sorted internally.
*   **Raises:** **ValueError** – If data\_name is not a valid string.

#### all\_data(self) → dict

Return a _shallow_ mapping of `{stream_name: list[Data]}`.

#### data(self, str data\_name) → list

Return the underlying data list for data\_name.

*   **Return type:** list\[[Data](/docs/latest/api_reference/core#nautilus_trader.core.Data)\]
*   **Raises:**
    *   **ValueError** – If data\_name is not a valid string.
    *   **KeyError** – If the stream is unknown.

#### init\_data(self, str data\_name, data\_generator, bool append\_data=True) → None

Add (or replace) a named data generator for streaming large datasets.

This method enables memory-efficient processing of large datasets by using Python generators that yield data chunks on-demand. The generator is called incrementally as data is consumed, allowing datasets larger than available memory to be processed.

The generator should yield lists of `Data` objects, where each list represents a chunk of data. When a chunk is exhausted, the iterator automatically calls `next()` on the generator to fetch the next chunk.

*   **Parameters:**
    *   **data\_name** (_str_) – Unique identifier for the data stream.
    *   **data\_generator** (_Generator_ \*\[\*_list_ _\[_[_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data) _\]_ _,_ _None_ _,_ _None_ _\]_) – A Python generator that yields lists of `Data` instances sorted ascending by ts\_init.
    *   **append\_data** (bool, default `True`) – Controls stream priority for timestamp ties: `True` – lower priority (appended). `False` – higher priority (prepended).
*   **Raises:** **ValueError** – If data\_name is not a valid string.

#### is\_done(self) → bool

Return `True` when every stream has been fully consumed.

#### next(self) → [Data](/docs/latest/api_reference/core#nautilus_trader.core.Data)

Return the next `Data` object in chronological order.

This method implements the core iteration logic, yielding data points from all streams in strict chronological order based on `ts_init` timestamps. When multiple data points have identical timestamps, stream priority determines the order.

The method automatically handles:

*   Single-stream optimization for performance
*   Multi-stream heap-based merging
*   Dynamic data loading from generators
*   Stream exhaustion and cleanup

*   **Returns:** The next `Data` object in chronological order, or `None` when all streams are exhausted.
*   **Return type:** [Data](/docs/latest/api_reference/core#nautilus_trader.core.Data) or None

#### remove\_data(self, str data\_name, bool complete\_remove=False) → void

Remove the data stream identified by `data_name`. The operation is silently ignored if the specified stream does not exist.

*   **Parameters:**
    *   **data\_name** (_str_) – The unique identifier of the data stream to remove.
        
    *   **complete\_remove** (_bool_ _,_ _default False_) –
        
        Controls the level of cleanup performed:
        
        *   `False`: Remove stream data but preserve generator function for potential
        
        > re-initialization (useful for temporary stream removal)
        
        *   `True`: Complete removal including any associated generator function (recommended for permanent stream removal)
*   **Raises:** **ValueError** – If data\_name is not a valid string.

#### set\_index(self, str data\_name, int index) → void

Move the cursor of data\_name to index and rebuild ordering.

*   **Raises:** **ValueError** – If data\_name is not a valid string.

## Class: BacktestEngine

Bases: `object`

BacktestEngine(config: BacktestEngineConfig | None = None) -> None

Provides a backtest engine to run a portfolio of strategies over historical data.

*   **Parameters:** **config** ([_BacktestEngineConfig_](/docs/latest/api_reference/config#nautilus_trader.backtest.config.BacktestEngineConfig) _,_ _optional_) – The configuration for the instance.
*   **Raises:** **TypeError** – If config is not of type BacktestEngineConfig.

#### add\_actor(self, Actor actor: Actor) → None

Add the given actor to the backtest engine.

*   **Parameters:** **actor** ([_Actor_](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) – The actor to add.

#### add\_actors(self, list actors: list\[Actor\]) → None

Add the given list of actors to the backtest engine.

*   **Parameters:** **actors** (_list_ _\[_[_Actor_](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor) _\]_) – The actors to add.

#### add\_data(self, list data, ClientId client\_id=None, bool validate=True, bool sort=True) → None

Add the given data to the backtest engine.

*   **Parameters:**
    *   **data** (_list_ _\[_[_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data) _\]_) – The data to add.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The client ID to associate with the data.
    *   **validate** (_bool_ _,_ _default True_) – If data should be validated (recommended when adding data directly to the engine).
    *   **sort** (_bool_ _,_ _default True_) – If data should be sorted by ts\_init with the rest of the stream after adding (recommended when adding data directly to the engine).
*   **Raises:**
    *   **ValueError** – If data is empty.
    *   **ValueError** – If data contains objects which are not a type of Data.
    *   **ValueError** – If instrument\_id for the data is not found in the cache.
    *   **ValueError** – If data elements do not have an instrument\_id and client\_id is `None`.
    *   **TypeError** – If data is a Rust PyO3 data type (cannot add directly to engine yet).

#### WARNING

Assumes all data elements are of the same type. Adding lists of varying data types could result in incorrect backtest logic.

Caution if adding data without sort being True, as this could lead to running backtests on a stream which does not have monotonically increasing timestamps.

#### add\_data\_iterator(self, str data\_name, generator: Generator\[list\[Data\], None, None\], ClientId client\_id=None) → None

Add a single stream generator that yields `list[Data]` objects for the low-level streaming backtest API.

*   **Parameters:**
    *   **data\_name** (_str_) – The name identifier for the data stream.
    *   **generator** (_Generator_ \*\[\*_list_ _\[_[_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data) _\]_ _,_ _None_ _,_ _None_ _\]_) – A Python generator that yields lists of `Data` objects.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The client ID to associate with the data.

#### add\_exec\_algorithm(self, ExecAlgorithm exec\_algorithm: ExecAlgorithm) → None

Add the given execution algorithm to the backtest engine.

*   **Parameters:** **exec\_algorithm** ([_ExecAlgorithm_](/docs/latest/api_reference/execution#nautilus_trader.execution.algorithm.ExecAlgorithm)) – The execution algorithm to add.

#### add\_exec\_algorithms(self, list exec\_algorithms: list\[ExecAlgorithm\]) → None

Add the given list of execution algorithms to the backtest engine.

*   **Parameters:** **exec\_algorithms** (_list_ _\[_[_ExecAlgorithm_](/docs/latest/api_reference/execution#nautilus_trader.execution.algorithm.ExecAlgorithm) _\]_) – The execution algorithms to add.

#### add\_instrument(self, Instrument instrument) → None

Add the instrument to the backtest engine.

The instrument must be valid for its associated venue. For instance, derivative instruments which would trade on margin cannot be added to a venue with a `CASH` account.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument to add.
*   **Raises:**
    *   [**InvalidConfiguration**](/docs/latest/api_reference/config#nautilus_trader.common.config.InvalidConfiguration) – If the venue for the instrument has not been added to the engine.
    *   [**InvalidConfiguration**](/docs/latest/api_reference/config#nautilus_trader.common.config.InvalidConfiguration) – If instrument is not valid for its associated venue.

#### add\_strategies(self, list strategies: list\[Strategy\]) → None

Add the given list of strategies to the backtest engine.

*   **Parameters:** **strategies** (_list_ _\[_[_Strategy_](/docs/latest/api_reference/trading#nautilus_trader.trading.Strategy) _\]_) – The strategies to add.

#### add\_strategy(self, Strategy strategy: Strategy) → None

Add the given strategy to the backtest engine.

*   **Parameters:** **strategy** ([_Strategy_](/docs/latest/api_reference/trading#nautilus_trader.trading.Strategy)) – The strategy to add.

#### add\_venue(self, Venue venue: Venue, OmsType oms\_type: OmsType, AccountType account\_type: AccountType, list starting\_balances: list\[Money\], Currency base\_currency: Currency | None = None, default\_leverage: Decimal | None = None, dict leverages: dict\[InstrumentId, Decimal\] | None = None, MarginModel margin\_model: MarginModel = None, list modules: list\[SimulationModule\] | None = None, FillModel fill\_model: FillModel | None = None, FeeModel fee\_model: FeeModel | None = None, LatencyModel latency\_model: LatencyModel | None = None, BookType book\_type: BookType = BookType.L1\_MBP, bool routing: bool = False, bool reject\_stop\_orders: bool = True, bool support\_gtd\_orders: bool = True, bool support\_contingent\_orders: bool = True, bool use\_position\_ids: bool = True, bool use\_random\_ids: bool = False, bool use\_reduce\_only: bool = True, bool use\_message\_queue: bool = True, bool bar\_execution: bool = True, bool bar\_adaptive\_high\_low\_ordering: bool = False, bool trade\_execution: bool = False, bool liquidity\_consumption: bool = False, bool allow\_cash\_borrowing: bool = False, bool frozen\_account: bool = False, price\_protection\_points=None) → None

Add a SimulatedExchange with the given parameters to the backtest engine.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue ID.
    *   **oms\_type** (OmsType {`HEDGING`, `NETTING`}) – The order management system type for the exchange. If `HEDGING` will generate new position IDs.
    *   **account\_type** (_AccountType_) – The account type for the exchange.
    *   **starting\_balances** (_list_ _\[_[_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _\]_) – The starting account balances (specify one for a single asset account).
    *   **base\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – The account base currency for the client. Use `None` for multi-currency accounts.
    *   **default\_leverage** (_Decimal_ _,_ _optional_) – The account default leverage (for margin accounts).
    *   **leverages** (_dict_ _\[_[_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _Decimal_ _\]_ _,_ _optional_) – The instrument specific leverage configuration (for margin accounts).
    *   **margin\_model** ([_MarginModelConfig_](/docs/latest/api_reference/config#nautilus_trader.backtest.config.MarginModelConfig) _,_ _optional_) – The margin calculation model configuration. Default ‘leveraged’.
    *   **modules** (_list_ _\[_[_SimulationModule_](#nautilus_trader.backtest.modules.SimulationModule) _\]_ _,_ _optional_) – The simulation modules to load into the exchange.
    *   **fill\_model** ([_FillModel_](#nautilus_trader.backtest.models.FillModel) _,_ _optional_) – The fill model for the exchange.
    *   **fee\_model** ([_FeeModel_](#nautilus_trader.backtest.models.FeeModel) _,_ _optional_) – The fee model for the venue.
    *   **latency\_model** ([_LatencyModel_](#nautilus_trader.backtest.models.LatencyModel) _,_ _optional_) – The latency model for the exchange.
    *   **book\_type** (BookType, default `BookType.L1_MBP`) – The default order book type.
    *   **routing** (_bool_ _,_ _default False_) – If multi-venue routing should be enabled for the execution client.
    *   **reject\_stop\_orders** (_bool_ _,_ _default True_) – If stop orders are rejected on submission if trigger price is in the market.
    *   **support\_gtd\_orders** (_bool_ _,_ _default True_) – If orders with GTD time in force will be supported by the venue.
    *   **support\_contingent\_orders** (_bool_ _,_ _default True_) – If contingent orders will be supported/respected by the venue. If False, then it’s expected the strategy will be managing any contingent orders.
    *   **use\_position\_ids** (_bool_ _,_ _default True_) – If venue position IDs will be generated on order fills.
    *   **use\_random\_ids** (_bool_ _,_ _default False_) – If all venue generated identifiers will be random UUID4’s.
    *   **use\_reduce\_only** (_bool_ _,_ _default True_) – If the reduce\_only execution instruction on orders will be honored.
    *   **use\_message\_queue** (_bool_ _,_ _default True_) – If an internal message queue should be used to process trading commands in sequence after they have initially arrived. Setting this to False would be appropriate for real-time sandbox environments, where we don’t want to introduce additional latency of waiting for the next data event before processing the trading command.
    *   **bar\_execution** (_bool_ _,_ _default True_) – If bars should be processed by the matching engine(s) (and move the market).
    *   **bar\_adaptive\_high\_low\_ordering** (_bool_ _,_ _default False_) – Determines whether the processing order of bar prices is adaptive based on a heuristic. This setting is only relevant when bar\_execution is True. If False, bar prices are always processed in the fixed order: Open, High, Low, Close. If True, the processing order adapts with the heuristic:
        *   If High is closer to Open than Low then the processing order is Open, High, Low, Close.
        *   If Low is closer to Open than High then the processing order is Open, Low, High, Close.
    *   **trade\_execution** (_bool_ _,_ _default False_) – If trades should be processed by the matching engine(s) (and move the market).
    *   **liquidity\_consumption** (_bool_ _,_ _default False_) – If liquidity consumption should be tracked per price level. When enabled, fills consume available liquidity which resets when fresh data arrives at that level. When disabled, each iteration can fill against the full book liquidity independently.
    *   **allow\_cash\_borrowing** (_bool_ _,_ _default False_) – If cash accounts should allow borrowing (negative balances).
    *   **frozen\_account** (_bool_ _,_ _default False_) – If the account for this exchange is frozen (balances will not change).
    *   **price\_protection\_points** (_int_ _,_ _optional_) – Defines an exchange-calculated price boundary (in points) to prevent marketable orders from executing at excessively aggressive prices.
*   **Raises:** **ValueError** – If venue is already registered with the engine.

#### backtest\_end

pd.Timestamp | None

Return the last backtest run time range end (if run).

*   **Return type:** pd.Timestamp or `None`
*   **Type:** BacktestEngine.backtest\_end

#### backtest\_start

pd.Timestamp | None

Return the last backtest run time range start (if run).

*   **Return type:** pd.Timestamp or `None`
*   **Type:** BacktestEngine.backtest\_start

#### cache

CacheFacade

Return the engines internal read-only cache.

*   **Return type:** [CacheFacade](/docs/latest/api_reference/cache#nautilus_trader.cache.base.CacheFacade)
*   **Type:** BacktestEngine.cache

#### change\_fill\_model(self, Venue venue, FillModel model) → None

Change the fill model for the exchange of the given venue.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue of the simulated exchange.
    *   **model** ([_FillModel_](#nautilus_trader.backtest.models.FillModel)) – The fill model to change to.

#### clear\_actors(self) → None

Clear all actors from the engines internal trader.

#### clear\_data(self) → None

Clear the engines internal data stream.

Does not clear added instruments.

#### clear\_exec\_algorithms(self) → None

Clear all execution algorithms from the engines internal trader.

#### clear\_strategies(self) → None

Clear all trading strategies from the engines internal trader.

#### data

list\[Data\]

Return the engines internal data stream.

*   **Return type:** list\[[Data](/docs/latest/api_reference/core#nautilus_trader.core.Data)\]
*   **Type:** BacktestEngine.data

#### dispose(self) → None

Dispose of the backtest engine by disposing the trader and releasing system resources.

Calling this method multiple times has the same effect as calling it once (it is idempotent). Once called, it cannot be reversed, and no other methods should be called on this instance.

#### dump\_pickled\_data(self) → bytes

Return the internal data stream pickled.

*   **Return type:** bytes

#### end(self)

Manually end the backtest.

#### get\_log\_guard(self) → nautilus\_pyo3.LogGuard | [LogGuard](/docs/latest/api_reference/common#nautilus_trader.common.component.LogGuard) | None

Return the global logging subsystems log guard.

May return `None` if the logging subsystem was already initialized.

*   **Return type:** nautilus\_pyo3.LogGuard | [LogGuard](/docs/latest/api_reference/common#nautilus_trader.common.component.LogGuard) | None

#### get\_result(self)

Return the backtest result from the last run.

*   **Return type:** [BacktestResult](#nautilus_trader.backtest.results.BacktestResult)

#### instance\_id

UUID4

Return the engines instance ID.

This is a unique identifier per initialized engine.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** BacktestEngine.instance\_id

#### iteration

int

Return the backtest engine iteration count.

*   **Return type:** int
*   **Type:** BacktestEngine.iteration

#### kernel

NautilusKernel

Return the internal kernel for the engine.

*   **Return type:** [NautilusKernel](/docs/latest/api_reference/system#nautilus_trader.system.kernel.NautilusKernel)
*   **Type:** BacktestEngine.kernel

#### list\_venues(self) → list\[[Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)\]

Return the venues contained within the engine.

*   **Return type:** list\[[Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)\]

#### load\_pickled\_data(self, bytes data) → None

Load the given pickled data directly into the internal data stream.

It is highly advised to only pass data to this method which was obtained through a call to .dump\_pickled\_data().

#### WARNING

This low-level direct access method makes the following assumptions: : - The data contains valid Nautilus objects only, which inherit from Data.

*   The data was successfully pickled from a call to pickle.dumps().
*   The data was sorted prior to pickling.
*   All required instruments have been added to the engine.

#### logger

Logger

Return the internal logger for the engine.

*   **Return type:** [Logger](/docs/latest/api_reference/common#nautilus_trader.common.component.Logger)
*   **Type:** BacktestEngine.logger

#### machine\_id

str

Return the engines machine ID.

*   **Return type:** str
*   **Type:** BacktestEngine.machine\_id

#### portfolio

PortfolioFacade

Return the engines internal read-only portfolio.

*   **Return type:** [PortfolioFacade](/docs/latest/api_reference/portfolio#nautilus_trader.portfolio.PortfolioFacade)
*   **Type:** BacktestEngine.portfolio

#### reset(self) → None

Reset the backtest engine.

All stateful fields are reset to their initial value, except for data and instruments which persist.

#### SEE ALSO

`https` : //nautilustrader.io/docs/concepts/backtesting#repeated-runs

#### run(self, start: datetime | str | int | None = None, end: datetime | str | int | None = None, str run\_config\_id: str | None = None, bool streaming: bool = False) → None

Run a backtest.

At the end of the run the trader and strategies will be stopped, then post-run analysis performed.

For datasets larger than available memory, use streaming mode with the following sequence:

*   1.  Add initial data batch and strategies
*   2.  Call run(streaming=True)
*   3.  Call clear\_data()
*   4.  Add next batch of data stream
*   5.  Call run(streaming=False) or end() when processing the final batch

*   **Parameters:**
    *   **start** (_datetime_ _or_ _str_ _or_ _int_ _,_ _optional_) – The start datetime (UTC) for the backtest run. If `None` engine runs from the start of the data.
        
    *   **end** (_datetime_ _or_ _str_ _or_ _int_ _,_ _optional_) – The end datetime (UTC) for the backtest run. If `None` engine runs to the end of the data.
        
    *   **run\_config\_id** (_str_ _,_ _optional_) – The tokenized BacktestRunConfig ID.
        
    *   **streaming** (_bool_ _,_ _default False_) –
        
        Controls data loading and processing mode:
        
        *   If False (default): Loads all data at once.
        
        > This is currently the only supported mode for custom data (e.g., option Greeks).
        
        *   If True, loads data in chunks for memory-efficient processing of large datasets.
*   **Raises:**
    *   **ValueError** – If no data has been added to the engine.
    *   **ValueError** – If the start is >= the end datetime.
    *   **RuntimeError** – If data has been added with sort=False but sort\_data() has not been called.

#### run\_config\_id

str

Return the last backtest engine run config ID.

*   **Return type:** str or `None`
*   **Type:** BacktestEngine.run\_config\_id

#### run\_finished

pd.Timestamp | None

Return when the last backtest run finished (if run).

*   **Return type:** pd.Timestamp or `None`
*   **Type:** BacktestEngine.run\_finished

#### run\_id

UUID4

Return the last backtest engine run ID (if run).

*   **Return type:** UUID4 or `None`
*   **Type:** BacktestEngine.run\_id

#### run\_started

pd.Timestamp | None

Return when the last backtest run started (if run).

*   **Return type:** pd.Timestamp or `None`
*   **Type:** BacktestEngine.run\_started

#### set\_default\_market\_data\_client(self) → None

#### sort\_data(self) → None

Sort the engines internal data stream.

#### trader

Trader

Return the engines internal trader.

*   **Return type:** [Trader](/docs/latest/api_reference/trading#nautilus_trader.trading.Trader)
*   **Type:** BacktestEngine.trader

#### trader\_id

TraderId

Return the engines trader ID.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)
*   **Type:** BacktestEngine.trader\_id

## Class: OrderMatchingEngine

Bases: `object`

OrderMatchingEngine(Instrument instrument, uint32\_t raw\_id, FillModel fill\_model, FeeModel fee\_model, BookType book\_type, OmsType oms\_type, AccountType account\_type, MessageBus msgbus, CacheFacade cache, TestClock clock, bool reject\_stop\_orders=True, bool support\_gtd\_orders=True, bool support\_contingent\_orders=True, bool use\_position\_ids=True, bool use\_random\_ids=False, bool use\_reduce\_only=True, bool bar\_execution=True, bool bar\_adaptive\_high\_low\_ordering=False, bool trade\_execution=False, bool liquidity\_consumption=False, price\_protection\_points=None) -> None

Provides an order matching engine for a single market.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The market instrument for the matching engine.
    *   **raw\_id** (_uint32\_t_) – The raw integer ID for the instrument.
    *   **fill\_model** ([_FillModel_](#nautilus_trader.backtest.models.FillModel)) – The fill model for the matching engine.
    *   **fee\_model** ([_FeeModel_](#nautilus_trader.backtest.models.FeeModel)) – The fee model for the matching engine.
    *   **book\_type** (_BookType_) – The order book type for the engine.
    *   **oms\_type** (_OmsType_) – The order management system type for the matching engine. Determines the generation and handling of venue position IDs.
    *   **account\_type** (_AccountType_) – The account type for the matching engine. Determines allowable executions based on the instrument.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the matching engine.
    *   **cache** ([_CacheFacade_](/docs/latest/api_reference/cache#nautilus_trader.cache.base.CacheFacade)) – The read-only cache for the matching engine.
    *   **clock** ([_TestClock_](/docs/latest/api_reference/common#nautilus_trader.common.component.TestClock)) – The clock for the matching engine.
    *   **logger** ([_Logger_](/docs/latest/api_reference/common#nautilus_trader.common.component.Logger)) – The logger for the matching engine.
    *   **bar\_execution** (_bool_ _,_ _default True_) – If bars should be processed by the matching engine (and move the market).
    *   **trade\_execution** (_bool_ _,_ _default False_) – If trades should be processed by the matching engine (and move the market).
    *   **liquidity\_consumption** (_bool_ _,_ _default False_) – If liquidity consumption should be tracked per price level.
    *   **reject\_stop\_orders** (_bool_ _,_ _default True_) – If stop orders are rejected if already in the market on submitting.
    *   **support\_gtd\_orders** (_bool_ _,_ _default True_) – If orders with GTD time in force will be supported by the venue.
    *   **support\_contingent\_orders** (_bool_ _,_ _default True_) – If contingent orders will be supported/respected by the venue. If False, then its expected the strategy will be managing any contingent orders.
    *   **use\_position\_ids** (_bool_ _,_ _default True_) – If venue position IDs will be generated on order fills.
    *   **use\_random\_ids** (_bool_ _,_ _default False_) – If all venue generated identifiers will be random UUID4’s.
    *   **use\_reduce\_only** (_bool_ _,_ _default True_) – If the reduce\_only execution instruction on orders will be honored.
    *   **bar\_adaptive\_high\_low\_ordering** (_bool_ _,_ _default False_) – Determines whether the processing order of bar prices is adaptive based on a heuristic. This setting is only relevant when bar\_execution is True. If False, bar prices are always processed in the fixed order: Open, High, Low, Close. If True, the processing order adapts with the heuristic:
        *   If High is closer to Open than Low then the processing order is Open, High, Low, Close.
        *   If Low is closer to Open than High then the processing order is Open, Low, High, Close.

#### accept\_order(self, Order order) → void

#### account\_type

The account type for the matching engine.

*   **Returns:** AccountType

#### apply\_fills(self, Order order, list fills, LiquiditySide liquidity\_side, PositionId venue\_position\_id: PositionId | None = None, Position position: Position | None = None) → void

Apply the given list of fills to the given order. Optionally provide existing position details.

*   If the fills list is empty, an error will be logged.
*   Market orders will be rejected if no opposing orders are available to fulfill them.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to fill.
    *   **fills** (_list_ \*\[\*_tuple_ _\[_[_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ [_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _\]_ _\]_) – The fills to apply to the order.
    *   **liquidity\_side** (_LiquiditySide_) – The liquidity side for the fill(s).
    *   **venue\_position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId) _,_ _optional_) – The current venue position ID related to the order (if assigned).
    *   **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position) _,_ _optional_) – The current position related to the order (if any).
*   **Raises:** **ValueError** – If liquidity\_side is `NO_LIQUIDITY_SIDE`.

#### WARNING

The liquidity\_side will override anything previously set on the order.

#### best\_ask\_price(self) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the best ask price for the given instrument ID (if found).

*   **Return type:** Price or `None`

#### best\_bid\_price(self) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the best bid price for the given instrument ID (if found).

*   **Return type:** Price or `None`

#### book\_type

The order book type for the matching engine.

*   **Returns:** BookType

#### cache

The cache for the matching engine.

*   **Returns:** CacheFacade

#### cancel\_order(self, Order order, bool cancel\_contingencies=True) → void

#### determine\_limit\_price\_and\_volume(self, Order order) → list

Return the projected fills for the given _limit_ order filling passively from its limit price.

The list may be empty if no fills.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to determine fills for.
*   **Return type:** list\[tuple\[[Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price), [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)\]\]
*   **Raises:** **ValueError** – If the order does not have a LIMIT price.

#### determine\_market\_price\_and\_volume(self, Order order) → list

Return the projected fills for the given _marketable_ order filling aggressively into the opposite order side.

The list may be empty if no fills.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to determine fills for.
*   **Return type:** list\[tuple\[[Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price), [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)\]\]

#### expire\_order(self, Order order) → void

#### fill\_limit\_order(self, Order order) → void

Fill the given limit order.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to fill.
*   **Raises:** **ValueError** – If the order does not have a LIMIT price.

#### fill\_market\_order(self, Order order) → void

Fill the given _marketable_ order.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to fill.

#### fill\_order(self, Order order, Price last\_px, Quantity last\_qty, LiquiditySide liquidity\_side, PositionId venue\_position\_id: PositionId | None = None, Position position: Position | None = None) → void

Apply the given list of fills to the given order. Optionally provide existing position details.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to fill.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The fill price for the order.
    *   **last\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The fill quantity for the order.
    *   **liquidity\_side** (_LiquiditySide_) – The liquidity side for the fill.
    *   **venue\_position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId) _,_ _optional_) – The current venue position ID related to the order (if assigned).
    *   **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position) _,_ _optional_) – The current position related to the order (if any).
*   **Raises:** **ValueError** – If liquidity\_side is `NO_LIQUIDITY_SIDE`.

#### WARNING

The liquidity\_side will override anything previously set on the order.

#### get\_book(self) → [OrderBook](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)

Return the internal order book.

*   **Return type:** [OrderBook](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)

#### get\_open\_ask\_orders(self) → list

Return the open ask orders at the exchange.

*   **Return type:** list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### get\_open\_bid\_orders(self) → list

Return the open bid orders in the matching engine.

*   **Return type:** list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### get\_open\_orders(self) → list

Return the open orders in the matching engine.

*   **Return type:** list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### instrument

The instrument for the matching engine.

*   **Returns:** Instrument

#### iterate(self, uint64\_t timestamp\_ns, AggressorSide aggressor\_side=AggressorSide.NO\_AGGRESSOR) → void

Iterate the matching engine by processing the bid and ask order sides and advancing time up to the given UNIX timestamp\_ns.

*   **Parameters:**
    *   **timestamp\_ns** (_uint64\_t_) – UNIX timestamp to advance the matching engine time to.
    *   **aggressor\_side** (_AggressorSide_ _,_ _default 'NO\_AGGRESSOR'_) – The aggressor side for trade execution processing.

#### market\_status

The market status for the matching engine.

*   **Returns:** MarketStatus

#### msgbus

The message bus for the matching engine.

*   **Returns:** MessageBus

#### oms\_type

The order management system type for the matching engine.

*   **Returns:** OmsType

#### order\_exists(self, ClientOrderId client\_order\_id) → bool

#### process\_bar(self, Bar bar) → void

Process the exchanges market for the given bar.

Market dynamics are simulated by auctioning open orders.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar to process.
*   **Raises:**
    *   **RuntimeError** – If a price precision does not match the instrument for the matching engine.
    *   **RuntimeError** – If a size precision does not match the instrument for the matching engine.

#### process\_batch\_cancel(self, BatchCancelOrders command, AccountId account\_id) → void

#### process\_cancel(self, CancelOrder command, AccountId account\_id) → void

#### process\_cancel\_all(self, CancelAllOrders command, AccountId account\_id) → void

#### process\_instrument\_close(self, InstrumentClose close) → void

Process the instrument close.

*   **Parameters:** **close** ([_InstrumentClose_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentClose)) – The close price to process.

#### process\_modify(self, ModifyOrder command, AccountId account\_id) → void

#### process\_order(self, Order order, AccountId account\_id) → void

#### process\_order\_book\_delta(self, OrderBookDelta delta) → void

Process the exchanges market for the given order book delta.

*   **Parameters:** **delta** ([_OrderBookDelta_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDelta)) – The order book delta to process.
*   **Raises:**
    *   **RuntimeError** – If the delta price precision does not match the instrument for the matching engine.
    *   **RuntimeError** – If the delta size precision does not match the instrument for the matching engine.

#### process\_order\_book\_deltas(self, OrderBookDeltas deltas) → void

Process the exchanges market for the given order book deltas.

*   **Parameters:** **delta** ([_OrderBookDeltas_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDeltas)) – The order book deltas to process.
*   **Raises:**
    *   **RuntimeError** – If any delta price precision does not match the instrument for the matching engine.
    *   **RuntimeError** – If any delta size precision does not match the instrument for the matching engine.

#### process\_order\_book\_depth10(self, OrderBookDepth10 depth) → void

Process the exchanges market for the given order book depth.

*   **Parameters:** **depth** ([_OrderBookDepth10_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDepth10)) – The order book depth to process.
*   **Raises:**
    *   **RuntimeError** – If any order price precision does not match the instrument for the matching engine.
    *   **RuntimeError** – If any order size precision does not match the instrument for the matching engine.

#### process\_quote\_tick(self, QuoteTick tick) → void

Process the exchanges market for the given quote tick.

The internal order book will only be updated if the venue book\_type is ‘L1\_MBP’.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick to process.
*   **Raises:**
    *   **RuntimeError** – If a price precision does not match the instrument for the matching engine.
    *   **RuntimeError** – If a size precision does not match the instrument for the matching engine.

#### process\_status(self, MarketStatusAction status) → void

Process the exchange status.

*   **Parameters:** **status** (_MarketStatusAction_) – The status action to process.

#### process\_trade\_tick(self, TradeTick tick) → void

Process the exchanges market for the given trade tick.

The internal order book will only be updated if the venue book\_type is ‘L1\_MBP’.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick to process.
*   **Raises:**
    *   **RuntimeError** – If the trades price precision does not match the instrument for the matching engine.
    *   **RuntimeError** – If the trades size precision does not match the instrument for the matching engine.

#### raw\_id

The instruments raw integer ID for the exchange.

*   **Returns:** int

#### reset(self) → void

#### set\_fill\_model(self, FillModel fill\_model) → void

Set the fill model to the given model.

*   **Parameters:** **fill\_model** ([_FillModel_](#nautilus_trader.backtest.models.FillModel)) – The fill model to set.

#### trigger\_stop\_order(self, Order order) → void

#### update\_instrument(self, Instrument instrument) → void

Update the matching engines current instrument definition with the given instrument.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument definition to update.

#### update\_order(self, Order order, Quantity qty, Price price=None, Price trigger\_price=None, bool update\_contingencies=True) → void

#### venue

The venue for the matching engine.

*   **Returns:** Venue

## Class: SimulatedExchange

Bases: `object`

SimulatedExchange(Venue venue, OmsType oms\_type, AccountType account\_type, list starting\_balances, Currency base\_currency: Currency | None, default\_leverage: Decimal, dict leverages: dict\[InstrumentId, Decimal\], list modules, PortfolioFacade portfolio, MessageBus msgbus, CacheFacade cache, TestClock clock, FillModel fill\_model, FeeModel fee\_model, LatencyModel latency\_model=None, MarginModel margin\_model=None, BookType book\_type=BookType.L1\_MBP, bool frozen\_account=False, bool reject\_stop\_orders=True, bool support\_gtd\_orders=True, bool support\_contingent\_orders=True, bool use\_position\_ids=True, bool use\_random\_ids=False, bool use\_reduce\_only=True, bool use\_message\_queue=True, bool bar\_execution=True, bool bar\_adaptive\_high\_low\_ordering=False, bool trade\_execution=False, bool liquidity\_consumption=False, price\_protection\_points=None) -> None

Provides a simulated exchange venue.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue to simulate.
    *   **oms\_type** (OmsType {`HEDGING`, `NETTING`}) – The order management system type used by the exchange.
    *   **account\_type** (_AccountType_) – The account type for the client.
    *   **starting\_balances** (_list_ _\[_[_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _\]_) – The starting balances for the exchange.
    *   **base\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – The account base currency for the client. Use `None` for multi-currency accounts.
    *   **default\_leverage** (_Decimal_) – The account default leverage (for margin accounts).
    *   **leverages** (_dict_ _\[_[_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _Decimal_ _\]_) – The instrument specific leverage configuration (for margin accounts).
    *   **modules** (_list_ _\[_[_SimulationModule_](#nautilus_trader.backtest.modules.SimulationModule) _\]_) – The simulation modules for the exchange.
    *   **portfolio** ([_PortfolioFacade_](/docs/latest/api_reference/portfolio#nautilus_trader.portfolio.PortfolioFacade)) – The read-only portfolio for the exchange.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the exchange.
    *   **cache** ([_CacheFacade_](/docs/latest/api_reference/cache#nautilus_trader.cache.base.CacheFacade)) – The read-only cache for the exchange.
    *   **clock** ([_TestClock_](/docs/latest/api_reference/common#nautilus_trader.common.component.TestClock)) – The clock for the exchange.
    *   **fill\_model** ([_FillModel_](#nautilus_trader.backtest.models.FillModel)) – The fill model for the exchange.
    *   **fee\_model** ([_FeeModel_](#nautilus_trader.backtest.models.FeeModel)) – The fee model for the exchange.
    *   **latency\_model** ([_LatencyModel_](#nautilus_trader.backtest.models.LatencyModel) _,_ _optional_) – The latency model for the exchange.
    *   **book\_type** (_BookType_) – The order book type for the exchange.
    *   **frozen\_account** (_bool_ _,_ _default False_) – If the account for this exchange is frozen (balances will not change).
    *   **reject\_stop\_orders** (_bool_ _,_ _default True_) – If stop orders are rejected on submission if in the market.
    *   **support\_gtd\_orders** (_bool_ _,_ _default True_) – If orders with GTD time in force will be supported by the exchange.
    *   **support\_contingent\_orders** (_bool_ _,_ _default True_) – If contingent orders will be supported/respected by the exchange. If False, then its expected the strategy will be managing any contingent orders.
    *   **use\_position\_ids** (_bool_ _,_ _default True_) – If venue position IDs will be generated on order fills.
    *   **use\_random\_ids** (_bool_ _,_ _default False_) – If all exchange generated identifiers will be random UUID4’s.
    *   **use\_reduce\_only** (_bool_ _,_ _default True_) – If the reduce\_only execution instruction on orders will be honored.
    *   **use\_message\_queue** (_bool_ _,_ _default True_) – If an internal message queue should be used to process trading commands in sequence after they have initially arrived. Setting this to False would be appropriate for real-time sandbox environments, where we don’t want to introduce additional latency of waiting for the next data event before processing the trading command.
    *   **bar\_execution** (_bool_ _,_ _default True_) – If bars should be processed by the matching engine(s) (and move the market).
    *   **bar\_adaptive\_high\_low\_ordering** (_bool_ _,_ _default False_) – Determines whether the processing order of bar prices is adaptive based on a heuristic. This setting is only relevant when bar\_execution is True. If False, bar prices are always processed in the fixed order: Open, High, Low, Close. If True, the processing order adapts with the heuristic:
        *   If High is closer to Open than Low then the processing order is Open, High, Low, Close.
        *   If Low is closer to Open than High then the processing order is Open, Low, High, Close.
    *   **price\_protection\_points** (_int_ _,_ _optional_) – Defines an exchange-calculated price boundary (in points) to prevent marketable orders from executing at excessively aggressive prices.
    *   **trade\_execution** (_bool_ _,_ _default False_) – If trades should be processed by the matching engine(s) (and move the market).
    *   **liquidity\_consumption** (_bool_ _,_ _default False_) – If liquidity consumption should be tracked per price level. When enabled, fills consume available liquidity which resets when fresh data arrives at that level. When disabled, each iteration can fill against the full book liquidity independently.
*   **Raises:**
    *   **ValueError** – If instruments is empty.
    *   **ValueError** – If instruments contains a type other than Instrument.
    *   **ValueError** – If starting\_balances is empty.
    *   **ValueError** – If starting\_balances contains a type other than Money.
    *   **ValueError** – If base\_currency and multiple starting balances.
    *   **ValueError** – If modules contains a type other than SimulationModule.

#### account\_type

The account base currency.

*   **Returns:** AccountType

#### add\_instrument(self, Instrument instrument) → void

Add the given instrument to the exchange.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument to add.
*   **Raises:**
    *   **ValueError** – If instrument.id.venue is not equal to the venue ID.
    *   [**InvalidConfiguration**](/docs/latest/api_reference/config#nautilus_trader.common.config.InvalidConfiguration) – If instrument is invalid for this venue.

#### adjust\_account(self, Money adjustment) → void

Adjust the account at the exchange with the given adjustment.

*   **Parameters:** **adjustment** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The adjustment for the account.

#### bar\_adaptive\_high\_low\_ordering

If the processing order of bar prices is adaptive based on a heuristic.

*   **Returns:** bool

#### bar\_execution

If bars should be processed by the matching engine(s) (and move the market).

*   **Returns:** bool

#### base\_currency

The account base currency (None for multi-currency accounts).

*   **Returns:** Currency or `None`

#### best\_ask\_price(self, InstrumentId instrument\_id) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the best ask price for the given instrument ID (if found).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the price.
*   **Return type:** Price or `None`

#### best\_bid\_price(self, InstrumentId instrument\_id) → [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)

Return the best bid price for the given instrument ID (if found).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the price.
*   **Return type:** Price or `None`

#### book\_type

The exchange default order book type.

*   **Returns:** BookType

#### cache

The cache wired to the exchange.

*   **Returns:** CacheFacade

#### default\_leverage

The accounts default leverage.

*   **Returns:** Decimal

#### exec\_client

The execution client wired to the exchange.

*   **Returns:** BacktestExecClient

#### fee\_model

The fee model for the exchange.

*   **Returns:** FeeModel

#### fill\_model

The fill model for the exchange.

*   **Returns:** FillModel

#### get\_account(self) → Account

Return the account for the registered client (if registered).

*   **Return type:** Account or `None`

#### get\_book(self, InstrumentId instrument\_id) → [OrderBook](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)

Return the order book for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the price.
*   **Return type:** OrderBook or `None`

#### get\_books(self) → dict

Return all order books within the exchange.

*   **Return type:** dict\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), [OrderBook](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)\]

#### get\_matching\_engine(self, InstrumentId instrument\_id) → [OrderMatchingEngine](#nautilus_trader.backtest.engine.OrderMatchingEngine)

Return the matching engine for the given instrument ID (if found).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the matching engine.
*   **Return type:** OrderMatchingEngine or `None`

#### get\_matching\_engines(self) → dict

Return all matching engines for the exchange (for every instrument).

*   **Return type:** dict\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), [OrderMatchingEngine](#nautilus_trader.backtest.engine.OrderMatchingEngine)\]

#### get\_open\_ask\_orders(self, InstrumentId instrument\_id=None) → list

Return the open ask orders at the exchange.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument\_id query filter.
*   **Return type:** list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### get\_open\_bid\_orders(self, InstrumentId instrument\_id=None) → list

Return the open bid orders at the exchange.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument\_id query filter.
*   **Return type:** list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### get\_open\_orders(self, InstrumentId instrument\_id=None) → list

Return the open orders at the exchange.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The instrument\_id query filter.
*   **Return type:** list\[[Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)\]

#### id

The exchange ID.

*   **Returns:** Venue

#### initialize\_account(self) → void

Initialize the account to the starting balances.

#### instruments

The exchange instruments.

*   **Returns:** dict\[InstrumentId, Instrument\]

#### is\_frozen\_account

If the account for the exchange is frozen.

*   **Returns:** bool

#### latency\_model

The latency model for the exchange.

*   **Returns:** LatencyModel

#### leverages

The accounts instrument specific leverage configuration.

*   **Returns:** dict\[InstrumentId, Decimal\]

#### liquidity\_consumption

If liquidity consumption is tracked per price level.

*   **Returns:** bool

#### margin\_model

The margin calculation model for the exchange.

*   **Returns:** MarginModel

#### modules

The simulation modules registered with the exchange.

*   **Returns:** list\[SimulationModule\]

#### msgbus

The message bus wired to the exchange.

*   **Returns:** MessageBus

#### oms\_type

The exchange order management system type.

*   **Returns:** OmsType

#### price\_protection\_points

Defines an exchange-calculated price boundary (in points) to prevent marketable orders from executing at excessively aggressive prices.

*   **Returns:** int

#### process(self, uint64\_t ts\_now) → void

Process the exchange to the given time.

All pending commands will be processed along with all simulation modules.

*   **Parameters:** **ts\_now** (_uint64\_t_) – The current UNIX timestamp (nanoseconds).

#### process\_bar(self, Bar bar) → void

Process the exchanges market for the given bar.

Market dynamics are simulated by auctioning open orders.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar to process.

#### process\_instrument\_close(self, InstrumentClose close) → void

Process the exchanges market for the given instrument close.

*   **Parameters:** **close** ([_InstrumentClose_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentClose)) – The instrument close to process.

#### process\_instrument\_status(self, InstrumentStatus data) → void

Process a specific instrument status.

*   **Parameters:** **data** ([_InstrumentStatus_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentStatus)) – The instrument status update to process.

#### process\_order\_book\_delta(self, OrderBookDelta delta) → void

Process the exchanges market for the given order book delta.

*   **Parameters:** **data** ([_OrderBookDelta_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDelta)) – The order book delta to process.

#### process\_order\_book\_deltas(self, OrderBookDeltas deltas) → void

Process the exchanges market for the given order book deltas.

*   **Parameters:** **data** ([_OrderBookDeltas_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDeltas)) – The order book deltas to process.

#### process\_order\_book\_depth10(self, OrderBookDepth10 depth) → void

Process the exchanges market for the given order book depth.

*   **Parameters:** **depth** ([_OrderBookDepth10_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDepth10)) – The order book depth to process.

#### process\_quote\_tick(self, QuoteTick tick) → void

Process the exchanges market for the given quote tick.

Market dynamics are simulated by auctioning open orders.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick to process.

#### process\_trade\_tick(self, TradeTick tick) → void

Process the exchanges market for the given trade tick.

Market dynamics are simulated by auctioning open orders.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick to process.

#### register\_client(self, BacktestExecClient client) → void

Register the given execution client with the simulated exchange.

*   **Parameters:** **client** ([_BacktestExecClient_](#nautilus_trader.backtest.execution_client.BacktestExecClient)) – The client to register

#### reject\_stop\_orders

If stop orders are rejected on submission if in the market.

*   **Returns:** bool

#### reset(self) → void

Reset the simulated exchange.

All stateful fields are reset to their initial value.

#### send(self, TradingCommand command) → void

Send the given trading command into the exchange.

*   **Parameters:** **command** ([_TradingCommand_](/docs/latest/api_reference/execution#nautilus_trader.execution.messages.TradingCommand)) – The command to send.

#### set\_fill\_model(self, FillModel fill\_model) → void

Set the fill model for all matching engines.

*   **Parameters:** **fill\_model** ([_FillModel_](#nautilus_trader.backtest.models.FillModel)) – The fill model to set.

#### set\_latency\_model(self, LatencyModel latency\_model) → void

Change the latency model for this exchange.

*   **Parameters:** **latency\_model** ([_LatencyModel_](#nautilus_trader.backtest.models.LatencyModel)) – The latency model to set.

#### starting\_balances

The account starting balances for each backtest run.

*   **Returns:** bool

#### support\_contingent\_orders

If contingent orders will be supported/respected by the venue.

*   **Returns:** bool

#### support\_gtd\_orders

If orders with GTD time in force will be supported by the venue.

*   **Returns:** bool

#### trade\_execution

If trades should be processed by the matching engine(s) (and move the market).

*   **Returns:** bool

#### update\_instrument(self, Instrument instrument) → void

Update the venues current instrument definition with the given instrument.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument definition to update.

#### use\_message\_queue

If an internal message queue is being used to sequentially process incoming trading commands.

*   **Returns:** bool

#### use\_position\_ids

If venue position IDs will be generated on order fills.

*   **Returns:** bool

#### use\_random\_ids

If venue order and position IDs will be randomly generated UUID4s.

*   **Returns:** bool

#### use\_reduce\_only

If the reduce\_only option on orders will be honored.

*   **Returns:** bool

## Class: BacktestExecClient

Bases: [`ExecutionClient`](/docs/latest/api_reference/execution#nautilus_trader.execution.client.ExecutionClient)

BacktestExecClient(SimulatedExchange exchange, MessageBus msgbus, Cache cache, TestClock clock, bool routing=False, bool frozen\_account=False, bool allow\_cash\_borrowing=False) -> None

Provides an execution client for the BacktestEngine.

*   **Parameters:**
    *   **exchange** ([_SimulatedExchange_](#nautilus_trader.backtest.engine.SimulatedExchange)) – The simulated exchange for the backtest.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the client.
    *   **cache** ([_Cache_](/docs/latest/api_reference/cache#nautilus_trader.cache.Cache)) – The cache for the client.
    *   **clock** ([_TestClock_](/docs/latest/api_reference/common#nautilus_trader.common.component.TestClock)) – The clock for the client.
    *   **routing** (_bool_) – If multi-venue routing is enabled for the client.
    *   **frozen\_account** (_bool_) – If the backtest run account is frozen.
    *   **allow\_cash\_borrowing** (_bool_) – If cash accounts should allow borrowing (negative balances).

#### account\_id

The clients account ID.

*   **Returns:** AccountId or `None`

#### account\_type

The clients account type.

*   **Returns:** AccountType

#### base\_currency

The clients account base currency (None for multi-currency accounts).

*   **Returns:** Currency or `None`

#### batch\_cancel\_orders(self, BatchCancelOrders command) → void

#### cancel\_all\_orders(self, CancelAllOrders command) → void

#### cancel\_order(self, CancelOrder command) → void

#### degrade(self) → void

Degrade the component.

While executing on\_degrade() any exception will be logged and reraised, then the component will remain in a `DEGRADING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### dispose(self) → void

Dispose of the component.

While executing on\_dispose() any exception will be logged and reraised, then the component will remain in a `DISPOSING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### fault(self) → void

Fault the component.

Calling this method multiple times has the same effect as calling it once (it is idempotent). Once called, it cannot be reversed, and no other methods should be called on this instance.

While executing on\_fault() any exception will be logged and reraised, then the component will remain in a `FAULTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the components class.

*   **Return type:** str

#### generate\_account\_state(self, list balances, list margins, bool reported, uint64\_t ts\_event, dict info=None) → void

Generate an AccountState event and publish on the message bus.

*   **Parameters:**
    *   **balances** (_list_ _\[_[_AccountBalance_](/docs/latest/api_reference/model/#nautilus_trader.model.AccountBalance) _\]_) – The account balances.
    *   **margins** (_list_ _\[_[_MarginBalance_](/docs/latest/api_reference/model/#nautilus_trader.model.MarginBalance) _\]_) – The margin balances.
    *   **reported** (_bool_) – If the balances are reported directly from the exchange.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the account state event occurred.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The additional implementation specific account information.

#### generate\_order\_accepted(self, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id, uint64\_t ts\_event) → void

Generate an OrderAccepted event and send it to the ExecutionEngine.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the event.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID (assigned by the venue).
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order accepted event occurred.

#### generate\_order\_cancel\_rejected(self, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id, str reason, uint64\_t ts\_event) → void

Generate an OrderCancelRejected event and send it to the ExecutionEngine.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the event.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID (assigned by the venue).
    *   **reason** (_str_) – The order cancel rejected reason.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order cancel rejected event occurred.

#### generate\_order\_canceled(self, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id, uint64\_t ts\_event) → void

Generate an OrderCanceled event and send it to the ExecutionEngine.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the event.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID (assigned by the venue).
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when order canceled event occurred.

#### generate\_order\_denied(self, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, str reason, uint64\_t ts\_event) → void

Generate an OrderDenied event and send it to the ExecutionEngine.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the event.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **reason** (_str_) – The order denied reason.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order denied event occurred.

#### generate\_order\_expired(self, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id, uint64\_t ts\_event) → void

Generate an OrderExpired event and send it to the ExecutionEngine.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the event.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID (assigned by the venue).
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order expired event occurred.

#### generate\_order\_filled(self, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id, PositionId venue\_position\_id: PositionId | None, TradeId trade\_id, OrderSide order\_side, OrderType order\_type, Quantity last\_qty, Price last\_px, Currency quote\_currency, Money commission, LiquiditySide liquidity\_side, uint64\_t ts\_event, dict info=None) → void

Generate an OrderFilled event and send it to the ExecutionEngine.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the event.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID (assigned by the venue).
    *   **trade\_id** ([_TradeId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TradeId)) – The trade ID.
    *   **venue\_position\_id** (PositionId or `None`) – The venue position ID associated with the order. If the trading venue has assigned a position ID / ticket then pass that here, otherwise pass `None` and the execution engine OMS will handle position ID resolution.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The execution order side.
    *   **order\_type** (_OrderType_) – The execution order type.
    *   **last\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The fill quantity for this execution.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The fill price for this execution (not average price).
    *   **quote\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency of the price.
    *   **commission** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The fill commission.
    *   **liquidity\_side** (LiquiditySide {`NO_LIQUIDITY_SIDE`, `MAKER`, `TAKER`}) – The execution liquidity side.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order filled event occurred.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional fill information.

#### generate\_order\_modify\_rejected(self, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id, str reason, uint64\_t ts\_event) → void

Generate an OrderModifyRejected event and send it to the ExecutionEngine.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the event.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID (assigned by the venue).
    *   **reason** (_str_) – The order update rejected reason.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order update rejection event occurred.

#### generate\_order\_rejected(self, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, str reason, uint64\_t ts\_event, bool due\_post\_only=False) → void

Generate an OrderRejected event and send it to the ExecutionEngine.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the event.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **reason** (_datetime_) – The order rejected reason.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order rejected event occurred.
    *   **due\_post\_only** (_bool_ _,_ _default False_) – If the order was rejected because it was post-only and would execute immediately as a taker.

#### generate\_order\_submitted(self, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, uint64\_t ts\_event) → void

Generate an OrderSubmitted event and send it to the ExecutionEngine.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the event.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order submitted event occurred.

#### generate\_order\_triggered(self, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id, uint64\_t ts\_event) → void

Generate an OrderTriggered event and send it to the ExecutionEngine.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the event.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID (assigned by the venue).
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order triggered event occurred.

#### generate\_order\_updated(self, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id, Quantity quantity, Price price, Price trigger\_price, uint64\_t ts\_event, bool venue\_order\_id\_modified=False) → void

Generate an OrderUpdated event and send it to the ExecutionEngine.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the event.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID (assigned by the venue).
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The orders current quantity.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The orders current price.
    *   **trigger\_price** (Price or `None`) – The orders current trigger price.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order update event occurred.
    *   **venue\_order\_id\_modified** (_bool_) – If the ID was modified for this event.

#### get\_account(self) → Account

Return the account for the client (if registered).

*   **Return type:** Account or `None`

#### id

The components ID.

*   **Returns:** ComponentId

#### is\_connected

If the client is connected.

*   **Returns:** bool

#### is\_degraded

bool

Return whether the current component state is `DEGRADED`.

*   **Return type:** bool
*   **Type:** Component.is\_degraded

#### is\_disposed

bool

Return whether the current component state is `DISPOSED`.

*   **Return type:** bool
*   **Type:** Component.is\_disposed

#### is\_faulted

bool

Return whether the current component state is `FAULTED`.

*   **Return type:** bool
*   **Type:** Component.is\_faulted

#### is\_initialized

bool

Return whether the component has been initialized (component.state >= `INITIALIZED`).

*   **Return type:** bool
*   **Type:** Component.is\_initialized

#### is\_running

bool

Return whether the current component state is `RUNNING`.

*   **Return type:** bool
*   **Type:** Component.is\_running

#### is\_stopped

bool

Return whether the current component state is `STOPPED`.

*   **Return type:** bool
*   **Type:** Component.is\_stopped

#### modify\_order(self, ModifyOrder command) → void

#### oms\_type

The venues order management system type.

*   **Returns:** OmsType

#### query\_account(self, QueryAccount command) → void

Query the account specified by the command which will generate an AccountState event.

*   **Parameters:** **command** ([_QueryAccount_](/docs/latest/api_reference/execution#nautilus_trader.execution.messages.QueryAccount)) – The command to execute.

#### query\_order(self, QueryOrder command) → void

Initiate a reconciliation for the queried order which will generate an OrderStatusReport.

*   **Parameters:** **command** ([_QueryOrder_](/docs/latest/api_reference/execution#nautilus_trader.execution.messages.QueryOrder)) – The command to execute.

#### reset(self) → void

Reset the component.

All stateful fields are reset to their initial value.

While executing on\_reset() any exception will be logged and reraised, then the component will remain in a `RESETTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### resume(self) → void

Resume the component.

While executing on\_resume() any exception will be logged and reraised, then the component will remain in a `RESUMING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### shutdown\_system(self, str reason=None) → void

Initiate a system-wide shutdown by generating and publishing a ShutdownSystem command.

The command is handled by the system’s NautilusKernel, which will invoke either stop (synchronously) or stop\_async (asynchronously) depending on the execution context and the presence of an active event loop.

*   **Parameters:** **reason** (_str_ _,_ _optional_) – The reason for issuing the shutdown command.

#### start(self) → void

Start the component.

While executing on\_start() any exception will be logged and reraised, then the component will remain in a `STARTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### state

ComponentState

Return the components current state.

*   **Return type:** ComponentState
*   **Type:** Component.state

#### stop(self) → void

Stop the component.

While executing on\_stop() any exception will be logged and reraised, then the component will remain in a `STOPPING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### submit\_order(self, SubmitOrder command) → void

#### submit\_order\_list(self, SubmitOrderList command) → void

#### trader\_id

The trader ID associated with the component.

*   **Returns:** TraderId

#### type

The components type.

*   **Returns:** type

#### venue

The clients venue ID (if not a routing client).

*   **Returns:** Venue or `None`

## Class: BestPriceFillModel

Bases: [`FillModel`](#nautilus_trader.backtest.models.FillModel)

Fill model that executes all orders at the best available price.

This model simulates optimistic market conditions where every order gets filled immediately at the best available price. Ideal for testing basic strategy logic.

#### get\_orderbook\_for\_fill\_simulation(self, Instrument instrument, Order order, Price best\_bid, Price best\_ask) → [OrderBook](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)

Return OrderBook with unlimited liquidity at best prices.

#### is\_limit\_filled(self) → bool

Return a value indicating whether a `LIMIT` order filled.

*   **Return type:** bool

#### is\_slipped(self) → bool

Return a value indicating whether an order fill slipped.

*   **Return type:** bool

#### prob\_fill\_on\_limit

The probability of limit orders filling on the limit price.

*   **Returns:** bool

#### prob\_slippage

The probability of aggressive order execution slipping.

*   **Returns:** bool

## Class: CompetitionAwareFillModel

Bases: [`FillModel`](#nautilus_trader.backtest.models.FillModel)

CompetitionAwareFillModel(double prob\_fill\_on\_limit=1.0, double prob\_slippage=0.0, random\_seed=None, double liquidity\_factor=0.3)

Fill model that simulates market competition effects.

Makes only a percentage of visible liquidity actually available, reflecting realistic conditions where multiple traders compete for the same liquidity.

#### get\_orderbook\_for\_fill\_simulation(self, Instrument instrument, Order order, Price best\_bid, Price best\_ask) → [OrderBook](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)

Return OrderBook with competition-adjusted liquidity.

#### is\_limit\_filled(self) → bool

Return a value indicating whether a `LIMIT` order filled.

*   **Return type:** bool

#### is\_slipped(self) → bool

Return a value indicating whether an order fill slipped.

*   **Return type:** bool

#### prob\_fill\_on\_limit

The probability of limit orders filling on the limit price.

*   **Returns:** bool

#### prob\_slippage

The probability of aggressive order execution slipping.

*   **Returns:** bool

## Class: FeeModel

Bases: `object`

Provides an abstract fee model for trades.

#### get\_commission(self, Order order, Quantity fill\_qty, Price fill\_px, Instrument instrument) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return the commission for a trade.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to calculate the commission for.
    *   **fill\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The fill quantity of the order.
    *   **fill\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The fill price of the order.
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the order.
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

## Class: FillModel

Bases: `object`

FillModel(double prob\_fill\_on\_limit=1.0, double prob\_slippage=0.0, int random\_seed: int | None = None, config=None) -> None

Provides probabilistic modeling for order fill dynamics including probability of fills and slippage by order type.

*   **Parameters:**
    *   **prob\_fill\_on\_limit** (_double_) – The probability of limit order filling if the market rests on its price.
    *   **prob\_slippage** (_double_) – The probability of order fill prices slipping by one tick.
    *   **random\_seed** (_int_ _,_ _optional_) – The random seed (if None then no random seed).
    *   **config** ([_FillModelConfig_](/docs/latest/api_reference/config#nautilus_trader.backtest.config.FillModelConfig) _,_ _optional_) – The configuration for the model.
*   **Raises:**
    *   **ValueError** – If any probability argument is not within range \[0, 1\].
    *   **TypeError** – If random\_seed is not None and not of type int.

#### get\_orderbook\_for\_fill\_simulation(self, Instrument instrument, Order order, Price best\_bid, Price best\_ask) → [OrderBook](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)

Return a simulated OrderBook for fill simulation.

This method allows custom fill models to provide their own liquidity simulation by returning a custom OrderBook that represents the expected market liquidity. The matching engine will use this simulated OrderBook to determine fills.

The default implementation returns None, which means the matching engine will use its standard fill logic (maintaining backward compatibility).

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument being traded.
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to simulate fills for.
    *   **best\_bid** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The current best bid price.
    *   **best\_ask** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The current best ask price.
*   **Returns:** The simulated OrderBook for fill simulation, or None to use default logic.
*   **Return type:** [OrderBook](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook) or None

#### is\_limit\_filled(self) → bool

Return a value indicating whether a `LIMIT` order filled.

*   **Return type:** bool

#### is\_slipped(self) → bool

Return a value indicating whether an order fill slipped.

*   **Return type:** bool

#### prob\_fill\_on\_limit

The probability of limit orders filling on the limit price.

*   **Returns:** bool

#### prob\_slippage

The probability of aggressive order execution slipping.

*   **Returns:** bool

## Class: FixedFeeModel

Bases: [`FeeModel`](#nautilus_trader.backtest.models.FeeModel)

FixedFeeModel(Money commission=None, bool charge\_commission\_once: bool = True, config=None) -> None

Provides a fixed fee model for trades.

*   **Parameters:**
    *   **commission** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The fixed commission amount for trades.
    *   **charge\_commission\_once** (_bool_ _,_ _default True_) – Whether to charge the commission once per order or per fill.
    *   **config** ([_FixedFeeModelConfig_](/docs/latest/api_reference/config#nautilus_trader.backtest.config.FixedFeeModelConfig) _,_ _optional_) – The configuration for the model.
*   **Raises:**
    *   **ValueError** – If both `commission` **and** `config` are provided, **or** if both are `None` (exactly one must be supplied).
    *   **ValueError** – If commission is not a positive amount.

#### get\_commission(self, Order order, Quantity fill\_qty, Price fill\_px, Instrument instrument) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

## Class: LatencyModel

Bases: `object`

LatencyModel(uint64\_t base\_latency\_nanos=NANOSECONDS\_IN\_MILLISECOND, uint64\_t insert\_latency\_nanos=0, uint64\_t update\_latency\_nanos=0, uint64\_t cancel\_latency\_nanos=0, config=None) -> None

Provides a latency model for simulated exchange message I/O.

*   **Parameters:**
    *   **base\_latency\_nanos** (_int_ _,_ _default 1\_000\_000\_000_) – The base latency (nanoseconds) for the model.
    *   **insert\_latency\_nanos** (_int_ _,_ _default 0_) – The order insert latency (nanoseconds) for the model.
    *   **update\_latency\_nanos** (_int_ _,_ _default 0_) – The order update latency (nanoseconds) for the model.
    *   **cancel\_latency\_nanos** (_int_ _,_ _default 0_) – The order cancel latency (nanoseconds) for the model.
    *   **config** ([_FillModelConfig_](/docs/latest/api_reference/config#nautilus_trader.backtest.config.FillModelConfig) _,_ _optional_) – The configuration for the model.
*   **Raises:**
    *   **ValueError** – If base\_latency\_nanos is negative (< 0).
    *   **ValueError** – If insert\_latency\_nanos is negative (< 0).
    *   **ValueError** – If update\_latency\_nanos is negative (< 0).
    *   **ValueError** – If cancel\_latency\_nanos is negative (< 0).

#### base\_latency\_nanos

The default latency to the exchange.

*   **Returns:** int

#### cancel\_latency\_nanos

The latency (nanoseconds) for order cancel messages to reach the exchange.

*   **Returns:** int

#### insert\_latency\_nanos

The latency (nanoseconds) for order insert messages to reach the exchange.

*   **Returns:** int

#### update\_latency\_nanos

The latency (nanoseconds) for order update messages to reach the exchange.

*   **Returns:** int

## Class: LeveragedMarginModel

Bases: [`MarginModel`](#nautilus_trader.backtest.models.MarginModel)

Leveraged margin model that divides margin requirements by leverage.

This model represents the current Nautilus behavior and may be appropriate for certain crypto exchanges or specific trading scenarios where leverage directly reduces margin requirements.

Formula:

*   Initial Margin = (notional\_value / leverage) \* instrument.margin\_init
*   Maintenance Margin = (notional\_value / leverage) \* instrument.margin\_maint

#### calculate\_margin\_init(self, Instrument instrument, Quantity quantity, Price price, leverage: Decimal, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Calculate initial margin with leverage division.

#### calculate\_margin\_maint(self, Instrument instrument, PositionSide side, Quantity quantity, Price price, leverage: Decimal, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Calculate maintenance margin with leverage division.

## Class: LimitOrderPartialFillModel

Bases: [`FillModel`](#nautilus_trader.backtest.models.FillModel)

Fill model that simulates partial fills for limit orders.

When price touches the limit level, only fills maximum 5 contracts of the order quantity, modeling typical limit order queue behavior.

#### get\_orderbook\_for\_fill\_simulation(self, Instrument instrument, Order order, Price best\_bid, Price best\_ask) → [OrderBook](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)

Return OrderBook with limited fills at limit prices.

#### is\_limit\_filled(self) → bool

Return a value indicating whether a `LIMIT` order filled.

*   **Return type:** bool

#### is\_slipped(self) → bool

Return a value indicating whether an order fill slipped.

*   **Return type:** bool

#### prob\_fill\_on\_limit

The probability of limit orders filling on the limit price.

*   **Returns:** bool

#### prob\_slippage

The probability of aggressive order execution slipping.

*   **Returns:** bool

## Class: MakerTakerFeeModel

Bases: [`FeeModel`](#nautilus_trader.backtest.models.FeeModel)

MakerTakerFeeModel(config=None) -> None

Provide a fee model for trades based on a maker/taker fee schedule and notional value of the trade.

*   **Parameters:** **config** ([_MakerTakerFeeModelConfig_](/docs/latest/api_reference/config#nautilus_trader.backtest.config.MakerTakerFeeModelConfig) _,_ _optional_) – The configuration for the fee model.

#### get\_commission(self, Order order, Quantity fill\_qty, Price fill\_px, Instrument instrument) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

## Class: MarginModel

Bases: `object`

Abstract base class for margin calculation models.

Different venues and instrument types may have varying approaches to calculating margin requirements. This abstraction allows for flexible margin calculation strategies.

#### calculate\_margin\_init(self, Instrument instrument, Quantity quantity, Price price, leverage: Decimal, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Calculate the initial (order) margin requirement.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the calculation.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The order price.
    *   **leverage** (_Decimal_) – The account leverage for this instrument.
    *   **use\_quote\_for\_inverse** (_bool_ _,_ _default False_) – If inverse instrument calculations use quote currency (instead of base).
*   **Returns:** The initial margin requirement.
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### calculate\_margin\_maint(self, Instrument instrument, PositionSide side, Quantity quantity, Price price, leverage: Decimal, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Calculate the maintenance (position) margin requirement.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the calculation.
    *   **side** (_PositionSide_) – The position side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The position quantity.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The current price.
    *   **leverage** (_Decimal_) – The account leverage for this instrument.
    *   **use\_quote\_for\_inverse** (_bool_ _,_ _default False_) – If inverse instrument calculations use quote currency (instead of base).
*   **Returns:** The maintenance margin requirement.
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

## Class: MarketHoursFillModel

Bases: [`FillModel`](#nautilus_trader.backtest.models.FillModel)

MarketHoursFillModel(double prob\_fill\_on\_limit=1.0, double prob\_slippage=0.0, random\_seed=None)

Fill model that simulates varying market conditions based on time.

Implements wider spreads during low liquidity periods (e.g., outside market hours). Essential for strategies that trade across different market sessions.

#### get\_orderbook\_for\_fill\_simulation(self, Instrument instrument, Order order, Price best\_bid, Price best\_ask) → [OrderBook](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)

Return OrderBook with time-dependent liquidity.

#### is\_limit\_filled(self) → bool

Return a value indicating whether a `LIMIT` order filled.

*   **Return type:** bool

#### is\_low\_liquidity\_period(self) → bool

Check if current time is during low liquidity period.

#### is\_slipped(self) → bool

Return a value indicating whether an order fill slipped.

*   **Return type:** bool

#### prob\_fill\_on\_limit

The probability of limit orders filling on the limit price.

*   **Returns:** bool

#### prob\_slippage

The probability of aggressive order execution slipping.

*   **Returns:** bool

#### set\_low\_liquidity\_period(self, bool is\_low\_liquidity) → void

Set the liquidity period for testing purposes.

## Class: OneTickSlippageFillModel

Bases: [`FillModel`](#nautilus_trader.backtest.models.FillModel)

Fill model that forces exactly one tick of slippage for all orders.

This model demonstrates how to create deterministic slippage by setting zero volume at best prices and unlimited volume one tick away.

#### get\_orderbook\_for\_fill\_simulation(self, Instrument instrument, Order order, Price best\_bid, Price best\_ask) → [OrderBook](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)

Return OrderBook with no volume at best prices, unlimited volume one tick away.

#### is\_limit\_filled(self) → bool

Return a value indicating whether a `LIMIT` order filled.

*   **Return type:** bool

#### is\_slipped(self) → bool

Return a value indicating whether an order fill slipped.

*   **Return type:** bool

#### prob\_fill\_on\_limit

The probability of limit orders filling on the limit price.

*   **Returns:** bool

#### prob\_slippage

The probability of aggressive order execution slipping.

*   **Returns:** bool

## Class: PerContractFeeModel

Bases: [`FeeModel`](#nautilus_trader.backtest.models.FeeModel)

PerContractFeeModel(Money commission=None, config=None) -> None

Provides a fee model which charges a commission per contract traded.

*   **Parameters:**
    *   **commission** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money) _,_ _optional_) – The commission amount per contract.
    *   **config** ([_PerContractFeeModelConfig_](/docs/latest/api_reference/config#nautilus_trader.backtest.config.PerContractFeeModelConfig) _,_ _optional_) – The configuration for the model.
*   **Raises:**
    *   **ValueError** – If both `commission` **and** `config` are provided, **or** if both are `None` (exactly one must be supplied).
    *   **ValueError** – If commission is negative (< 0).

#### get\_commission(self, Order order, Quantity fill\_qty, Price fill\_px, Instrument instrument) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

## Class: ProbabilisticFillModel

Bases: [`FillModel`](#nautilus_trader.backtest.models.FillModel)

Fill model that replicates the current probabilistic behavior.

This model demonstrates how to implement the existing FillModel’s probabilistic behavior using the new simulation approach: 50% chance of best price fill, 50% chance of one tick slippage.

#### get\_orderbook\_for\_fill\_simulation(self, Instrument instrument, Order order, Price best\_bid, Price best\_ask) → [OrderBook](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)

Return OrderBook based on probabilistic logic.

#### is\_limit\_filled(self) → bool

Return a value indicating whether a `LIMIT` order filled.

*   **Return type:** bool

#### is\_slipped(self) → bool

Return a value indicating whether an order fill slipped.

*   **Return type:** bool

#### prob\_fill\_on\_limit

The probability of limit orders filling on the limit price.

*   **Returns:** bool

#### prob\_slippage

The probability of aggressive order execution slipping.

*   **Returns:** bool

## Class: SizeAwareFillModel

Bases: [`FillModel`](#nautilus_trader.backtest.models.FillModel)

Fill model that applies different execution models based on order size.

Small orders (<=10) get good liquidity at best prices. Large orders experience price impact with partial fills at worse prices.

#### get\_orderbook\_for\_fill\_simulation(self, Instrument instrument, Order order, Price best\_bid, Price best\_ask) → [OrderBook](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)

Return OrderBook with size-dependent liquidity.

#### is\_limit\_filled(self) → bool

Return a value indicating whether a `LIMIT` order filled.

*   **Return type:** bool

#### is\_slipped(self) → bool

Return a value indicating whether an order fill slipped.

*   **Return type:** bool

#### prob\_fill\_on\_limit

The probability of limit orders filling on the limit price.

*   **Returns:** bool

#### prob\_slippage

The probability of aggressive order execution slipping.

*   **Returns:** bool

## Class: StandardMarginModel

Bases: [`MarginModel`](#nautilus_trader.backtest.models.MarginModel)

Standard margin model that uses fixed percentages without leverage division.

This model matches traditional broker behavior (e.g., Interactive Brokers) where margin requirements are fixed percentages of notional value regardless of account leverage. Leverage affects buying power but not margin requirements.

Formula:

*   Initial Margin = notional\_value \* instrument.margin\_init
*   Maintenance Margin = notional\_value \* instrument.margin\_maint

#### calculate\_margin\_init(self, Instrument instrument, Quantity quantity, Price price, leverage: Decimal, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Calculate initial margin using fixed percentage of notional value.

#### calculate\_margin\_maint(self, Instrument instrument, PositionSide side, Quantity quantity, Price price, leverage: Decimal, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Calculate maintenance margin using fixed percentage of notional value.

## Class: ThreeTierFillModel

Bases: [`FillModel`](#nautilus_trader.backtest.models.FillModel)

Fill model with three-tier pricing for realistic market depth simulation.

Distributes 100-contract order fills across three price levels:

*   50 contracts at best price
*   30 contracts 1 tick worse
*   20 contracts 2 ticks worse

#### get\_orderbook\_for\_fill\_simulation(self, Instrument instrument, Order order, Price best\_bid, Price best\_ask) → [OrderBook](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)

Return OrderBook with three-tier liquidity structure.

#### is\_limit\_filled(self) → bool

Return a value indicating whether a `LIMIT` order filled.

*   **Return type:** bool

#### is\_slipped(self) → bool

Return a value indicating whether an order fill slipped.

*   **Return type:** bool

#### prob\_fill\_on\_limit

The probability of limit orders filling on the limit price.

*   **Returns:** bool

#### prob\_slippage

The probability of aggressive order execution slipping.

*   **Returns:** bool

## Class: TwoTierFillModel

Bases: [`FillModel`](#nautilus_trader.backtest.models.FillModel)

Fill model with two-tier pricing: first 10 contracts at best price, remainder one tick worse.

This model simulates basic market depth behavior and provides realistic simulation of basic market impact for small to medium orders.

#### get\_orderbook\_for\_fill\_simulation(self, Instrument instrument, Order order, Price best\_bid, Price best\_ask) → [OrderBook](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)

Return OrderBook with two-tier liquidity structure.

#### is\_limit\_filled(self) → bool

Return a value indicating whether a `LIMIT` order filled.

*   **Return type:** bool

#### is\_slipped(self) → bool

Return a value indicating whether an order fill slipped.

*   **Return type:** bool

#### prob\_fill\_on\_limit

The probability of limit orders filling on the limit price.

*   **Returns:** bool

#### prob\_slippage

The probability of aggressive order execution slipping.

*   **Returns:** bool

## Class: VolumeSensitiveFillModel

Bases: [`FillModel`](#nautilus_trader.backtest.models.FillModel)

VolumeSensitiveFillModel(double prob\_fill\_on\_limit=1.0, double prob\_slippage=0.0, random\_seed=None)

Fill model that adjusts liquidity based on recent trading volume.

Creates realistic market depth based on actual market activity by using recent bar volume data to determine available liquidity.

#### get\_orderbook\_for\_fill\_simulation(self, Instrument instrument, Order order, Price best\_bid, Price best\_ask) → [OrderBook](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)

Return OrderBook with volume-based liquidity.

#### is\_limit\_filled(self) → bool

Return a value indicating whether a `LIMIT` order filled.

*   **Return type:** bool

#### is\_slipped(self) → bool

Return a value indicating whether an order fill slipped.

*   **Return type:** bool

#### prob\_fill\_on\_limit

The probability of limit orders filling on the limit price.

*   **Returns:** bool

#### prob\_slippage

The probability of aggressive order execution slipping.

*   **Returns:** bool

#### set\_recent\_volume(self, double volume) → void

Set recent volume for testing purposes.

## Class: FXRolloverInterestModule

Bases: [`SimulationModule`](#nautilus_trader.backtest.modules.SimulationModule)

FXRolloverInterestModule(config: FXRolloverInterestConfig)

Provides an FX rollover interest simulation module.

*   **Parameters:** **config** ([_FXRolloverInterestConfig_](/docs/latest/api_reference/config#nautilus_trader.backtest.config.FXRolloverInterestConfig))

#### active\_task\_ids(self) → list

Return the active task identifiers.

*   **Return type:** list\[[TaskId](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)\]

#### add\_synthetic(self, SyntheticInstrument synthetic) → void

Add the created synthetic instrument to the cache.

*   **Parameters:** **synthetic** ([_SyntheticInstrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)) – The synthetic instrument to add to the cache.
*   **Raises:** **KeyError** – If synthetic is already in the cache.

#### cache

The read-only cache for the actor.

*   **Returns:** CacheFacade

#### cancel\_all\_tasks(self) → void

Cancel all queued and active tasks.

#### cancel\_task(self, task\_id: [TaskId](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)) → void

Cancel the task with the given task\_id (if queued or active).

If the task is not found then a warning is logged.

*   **Parameters:** **task\_id** ([_TaskId_](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)) – The task identifier.

#### clock

The actors clock.

*   **Returns:** Clock

#### config

The actors configuration.

*   **Returns:** NautilusConfig

#### degrade(self) → void

Degrade the component.

While executing on\_degrade() any exception will be logged and reraised, then the component will remain in a `DEGRADING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### deregister\_warning\_event(self, type event) → void

Deregister the given event type from warning log levels.

*   **Parameters:** **event** (_type_) – The event class to deregister.

#### dispose(self) → void

Dispose of the component.

While executing on\_dispose() any exception will be logged and reraised, then the component will remain in a `DISPOSING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### exchange

#### fault(self) → void

Fault the component.

Calling this method multiple times has the same effect as calling it once (it is idempotent). Once called, it cannot be reversed, and no other methods should be called on this instance.

While executing on\_fault() any exception will be logged and reraised, then the component will remain in a `FAULTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the components class.

*   **Return type:** str

#### greeks

The read-only greeks calculator for the actor.

*   **Returns:** GreeksCalculator

#### handle\_bar(self, Bar bar, bool historical=False) → void

Handle the given bar data.

If state is `RUNNING` then passes to on\_bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_data(self, Data data) → void

Handle the given data.

If state is `RUNNING` then passes to on\_data.

*   **Parameters:** **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The data received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_event(self, Event event) → void

Handle the given event.

If state is `RUNNING` then passes to on\_event.

*   **Parameters:** **event** ([_Event_](/docs/latest/api_reference/core#nautilus_trader.core.Event)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_funding\_rate(self, FundingRateUpdate funding\_rate) → void

Handle the given funding rate update.

If state is `RUNNING` then passes to on\_funding\_rate.

*   **Parameters:** **funding\_rate** ([_FundingRateUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.FundingRateUpdate)) – The funding rate update received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_historical\_bar(self, Bar bar) → void

#### handle\_historical\_data(self, data) → void

Handle the given historical data.

*   **Parameters:** **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The historical data received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_historical\_order\_book\_depth(self, OrderBookDepth10 depth) → void

#### handle\_historical\_quote\_tick(self, QuoteTick tick) → void

#### handle\_historical\_trade\_tick(self, TradeTick tick) → void

#### handle\_index\_price(self, IndexPriceUpdate index\_price) → void

Handle the given index price update.

If state is `RUNNING` then passes to on\_index\_price.

*   **Parameters:** **index\_price** ([_IndexPriceUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.IndexPriceUpdate)) – The index price update received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_instrument(self, Instrument instrument) → void

Handle the given instrument.

Passes to on\_instrument if state is `RUNNING`.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_instrument\_close(self, InstrumentClose update) → void

Handle the given instrument close update.

If state is `RUNNING` then passes to on\_instrument\_close.

*   **Parameters:** **update** ([_InstrumentClose_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentClose)) – The update received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_instrument\_status(self, InstrumentStatus data) → void

Handle the given instrument status update.

If state is `RUNNING` then passes to on\_instrument\_status.

*   **Parameters:** **data** ([_InstrumentStatus_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentStatus)) – The status update received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_mark\_price(self, MarkPriceUpdate mark\_price) → void

Handle the given mark price update.

If state is `RUNNING` then passes to on\_mark\_price.

*   **Parameters:** **mark\_price** ([_MarkPriceUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.MarkPriceUpdate)) – The mark price update received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_order\_book(self, OrderBook order\_book) → void

Handle the given order book.

Passes to on\_order\_book if state is `RUNNING`.

*   **Parameters:** **order\_book** ([_OrderBook_](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)) – The order book received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_order\_book\_deltas(self, deltas) → void

Handle the given order book deltas.

Passes to on\_order\_book\_deltas if state is `RUNNING`. The deltas will be nautilus\_pyo3.OrderBookDeltas if the pyo3\_conversion flag was set for the subscription.

*   **Parameters:** **deltas** ([_OrderBookDeltas_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDeltas) _or_ _nautilus\_pyo3.OrderBookDeltas_) – The order book deltas received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_order\_book\_depth(self, OrderBookDepth10 depth, bool historical=False) → void

Handle the given order book depth

Passes to on\_order\_book\_depth if state is `RUNNING`.

*   **Parameters:** **depth** ([_OrderBookDepth10_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDepth10)) – The order book depth received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_quote\_tick(self, QuoteTick tick, bool historical=False) → void

Handle the given quote tick.

If state is `RUNNING` then passes to on\_quote\_tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_signal(self, Data signal) → void

Handle the given signal.

If state is `RUNNING` then passes to on\_signal.

*   **Parameters:** **signal** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The signal received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_trade\_tick(self, TradeTick tick, bool historical=False) → void

Handle the given trade tick.

If state is `RUNNING` then passes to on\_trade\_tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick received.

#### WARNING

System method (not intended to be called by user code).

#### has\_active\_tasks(self) → bool

Return a value indicating whether there are any active tasks.

*   **Return type:** bool

#### has\_any\_tasks(self) → bool

Return a value indicating whether there are any queued OR active tasks.

*   **Return type:** bool

#### has\_pending\_requests(self) → bool

Return whether the actor is pending processing for any requests.

*   **Returns:** True if any requests are pending, else False.
*   **Return type:** bool

#### has\_queued\_tasks(self) → bool

Return a value indicating whether there are any queued tasks.

*   **Return type:** bool

#### id

The components ID.

*   **Returns:** ComponentId

#### indicators\_initialized(self) → bool

Return a value indicating whether all indicators are initialized.

*   **Returns:** True if all initialized, else False
*   **Return type:** bool

#### is\_degraded

bool

Return whether the current component state is `DEGRADED`.

*   **Return type:** bool
*   **Type:** Component.is\_degraded

#### is\_disposed

bool

Return whether the current component state is `DISPOSED`.

*   **Return type:** bool
*   **Type:** Component.is\_disposed

#### is\_faulted

bool

Return whether the current component state is `FAULTED`.

*   **Return type:** bool
*   **Type:** Component.is\_faulted

#### is\_initialized

bool

Return whether the component has been initialized (component.state >= `INITIALIZED`).

*   **Return type:** bool
*   **Type:** Component.is\_initialized

#### is\_pending\_request(self, UUID4 request\_id) → bool

Return whether the request for the given identifier is pending processing.

*   **Parameters:** **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The request ID to check.
*   **Returns:** True if request is pending, else False.
*   **Return type:** bool

#### is\_running

bool

Return whether the current component state is `RUNNING`.

*   **Return type:** bool
*   **Type:** Component.is\_running

#### is\_stopped

bool

Return whether the current component state is `STOPPED`.

*   **Return type:** bool
*   **Type:** Component.is\_stopped

#### load(self, dict state) → void

Load the actor/strategy state from the give state dictionary.

Calls on\_load and passes the state.

*   **Parameters:** **state** (_dict_ \*\[\*_str_ _,_ _bytes_ _\]_) – The strategy state to load.

#### WARNING

Exceptions raised will be caught, logged, and reraised.

#### log

The actors logger.

*   **Returns:** Logger

#### log\_diagnostics(self, Logger logger) → void

Log diagnostics out to the BacktestEngine logger.

*   **Parameters:** **logger** ([_Logger_](/docs/latest/api_reference/common#nautilus_trader.common.component.Logger)) – The logger to log to.

#### msgbus

The message bus for the actor (if registered).

*   **Returns:** MessageBus or `None`

#### on\_bar(self, Bar bar) → void

Actions to be performed when running and receives a bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar received.

#### WARNING

System method (not intended to be called by user code).

#### on\_data(self, data) → void

Actions to be performed when running and receives data.

*   **Parameters:** **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The data received.

#### WARNING

System method (not intended to be called by user code).

#### on\_degrade(self) → void

Actions to be performed on degrade.

#### WARNING

System method (not intended to be called by user code).

Should be overridden in the actor implementation.

#### on\_dispose(self) → void

Actions to be performed on dispose.

Cleanup/release any resources used here.

#### WARNING

System method (not intended to be called by user code).

#### on\_event(self, Event event) → void

Actions to be performed running and receives an event.

*   **Parameters:** **event** ([_Event_](/docs/latest/api_reference/core#nautilus_trader.core.Event)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_fault(self) → void

Actions to be performed on fault.

Cleanup any resources used by the actor here.

#### WARNING

System method (not intended to be called by user code).

Should be overridden in the actor implementation.

#### on\_funding\_rate(self, FundingRateUpdate funding\_rate) → void

Actions to be performed when running and receives a funding rate update.

*   **Parameters:** **funding\_rate** ([_FundingRateUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.FundingRateUpdate)) – The funding rate update received.

#### WARNING

System method (not intended to be called by user code).

#### on\_historical\_data(self, data) → void

Actions to be performed when running and receives historical data.

*   **Parameters:** **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The historical data received.

#### WARNING

System method (not intended to be called by user code).

#### on\_index\_price(self, IndexPriceUpdate index\_price) → void

Actions to be performed when running and receives an index price update.

*   **Parameters:** **index\_price** ([_IndexPriceUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.IndexPriceUpdate)) – The index price update received.

#### WARNING

System method (not intended to be called by user code).

#### on\_instrument(self, Instrument instrument) → void

Actions to be performed when running and receives an instrument.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument received.

#### WARNING

System method (not intended to be called by user code).

#### on\_instrument\_close(self, InstrumentClose update) → void

Actions to be performed when running and receives an instrument close update.

*   **Parameters:** **update** ([_InstrumentClose_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentClose)) – The instrument close received.

#### WARNING

System method (not intended to be called by user code).

#### on\_instrument\_status(self, InstrumentStatus data) → void

Actions to be performed when running and receives an instrument status update.

*   **Parameters:** **data** ([_InstrumentStatus_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentStatus)) – The instrument status update received.

#### WARNING

System method (not intended to be called by user code).

#### on\_load(self, dict state) → void

Actions to be performed when the actor state is loaded.

Saved state values will be contained in the give state dictionary.

*   **Parameters:** **state** (_dict_ \*\[\*_str_ _,_ _bytes_ _\]_) – The strategy state to load.

#### WARNING

System method (not intended to be called by user code).

#### on\_mark\_price(self, MarkPriceUpdate mark\_price) → void

Actions to be performed when running and receives a mark price update.

*   **Parameters:** **mark\_price** ([_MarkPriceUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.MarkPriceUpdate)) – The mark price update received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_book(self, OrderBook order\_book) → void

Actions to be performed when running and receives an order book.

*   **Parameters:** **order\_book** ([_OrderBook_](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)) – The order book received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_book\_deltas(self, deltas) → void

Actions to be performed when running and receives order book deltas.

*   **Parameters:** **deltas** ([_OrderBookDeltas_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDeltas) _or_ _nautilus\_pyo3.OrderBookDeltas_) – The order book deltas received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_book\_depth(self, depth) → void

Actions to be performed when running and receives an order book depth.

*   **Parameters:** **depth** ([_OrderBookDepth10_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDepth10)) – The order book depth received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_canceled(self, OrderCanceled event) → void

Actions to be performed when running and receives an order canceled event.

*   **Parameters:** **event** ([_OrderCanceled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderCanceled)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_filled(self, OrderFilled event) → void

Actions to be performed when running and receives an order filled event.

*   **Parameters:** **event** ([_OrderFilled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderFilled)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_quote\_tick(self, QuoteTick tick) → void

Actions to be performed when running and receives a quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick received.

#### WARNING

System method (not intended to be called by user code).

#### on\_reset(self) → void

Actions to be performed on reset.

#### WARNING

System method (not intended to be called by user code).

Should be overridden in a user implementation.

#### on\_resume(self) → void

Actions to be performed on resume.

#### WARNING

System method (not intended to be called by user code).

#### on\_save(self) → dict

Actions to be performed when the actor state is saved.

Create and return a state dictionary of values to be saved.

*   **Returns:** The strategy state to save.
*   **Return type:** dict\[str, bytes\]

#### WARNING

System method (not intended to be called by user code).

#### on\_signal(self, signal) → void

Actions to be performed when running and receives signal data.

*   **Parameters:** **signal** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The signal received.

#### WARNING

System method (not intended to be called by user code).

#### on\_start(self) → void

Actions to be performed on start.

The intent is that this method is called once per trading ‘run’, when initially starting.

It is recommended to subscribe/request for data here.

#### WARNING

System method (not intended to be called by user code).

Should be overridden in a user implementation.

#### on\_stop(self) → void

Actions to be performed on stop.

The intent is that this method is called to pause, or when done for day.

#### WARNING

System method (not intended to be called by user code).

Should be overridden in a user implementation.

#### on\_trade\_tick(self, TradeTick tick) → void

Actions to be performed when running and receives a trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick received.

#### WARNING

System method (not intended to be called by user code).

#### pending\_requests(self) → set

Return the request IDs which are currently pending processing.

*   **Return type:** set\[[UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)\]

#### portfolio

The read-only portfolio for the actor.

*   **Returns:** PortfolioFacade

#### pre\_process(self, Data data) → void

Abstract method pre\_process (implement in subclass).

#### process(self, uint64\_t ts\_now) → void

Process the given tick through the module.

*   **Parameters:** **ts\_now** (_uint64\_t_) – The current UNIX timestamp (nanoseconds) in the simulated exchange.

#### publish\_data(self, DataType data\_type, Data data) → void

Publish the given data to the message bus.

*   **Parameters:**
    *   **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type being published.
    *   **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The data to publish.

#### publish\_signal(self, str name, value, uint64\_t ts\_event=0) → void

Publish the given value as a signal to the message bus.

*   **Parameters:**
    *   **name** (_str_) – The name of the signal being published. The signal name will be converted to title case, with each word capitalized (e.g., ‘example’ becomes ‘SignalExample’).
    *   **value** (_object_) – The signal data to publish.
    *   **ts\_event** (_uint64\_t_ _,_ _optional_) – UNIX timestamp (nanoseconds) when the signal event occurred. If `None` then will timestamp current time.

#### queue\_for\_executor(self, func: Callable\[..., Any\], tuple args=None, dict kwargs=None)

Queues the callable func to be executed as fn(\*args, \*\*kwargs) sequentially.

*   **Parameters:**
    *   **func** (_Callable_) – The function to be executed.
    *   **args** (_positional arguments_) – The positional arguments for the call to func.
    *   **kwargs** (_arbitrary keyword arguments_) – The keyword arguments for the call to func.
*   **Raises:** **TypeError** – If func is not of type Callable.

#### queued\_task\_ids(self) → list

Return the queued task identifiers.

*   **Return type:** list\[[TaskId](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)\]

#### register\_base(self, PortfolioFacade portfolio, MessageBus msgbus, CacheFacade cache, Clock clock) → void

Register with a trader.

*   **Parameters:**
    *   **portfolio** ([_PortfolioFacade_](/docs/latest/api_reference/portfolio#nautilus_trader.portfolio.PortfolioFacade)) – The read-only portfolio for the actor.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the actor.
    *   **cache** ([_CacheFacade_](/docs/latest/api_reference/cache#nautilus_trader.cache.base.CacheFacade)) – The read-only cache for the actor.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the actor.

#### WARNING

System method (not intended to be called by user code).

#### register\_executor(self, loop: asyncio.AbstractEventLoop, executor: Executor) → void

Register the given Executor for the actor.

*   **Parameters:**
    *   **loop** (_asyncio.AbstractEventLoop_) – The event loop of the application.
    *   **executor** (_concurrent.futures.Executor_) – The executor to register.
*   **Raises:** **TypeError** – If executor is not of type concurrent.futures.Executor

#### register\_indicator\_for\_bars(self, BarType bar\_type, Indicator indicator) → void

Register the given indicator with the actor/strategy to receive bar data for the given bar type.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for bar updates.
    *   **indicator** ([_Indicator_](/docs/latest/api_reference/indicators#nautilus_trader.indicators.Indicator)) – The indicator to register.

#### register\_indicator\_for\_quote\_ticks(self, InstrumentId instrument\_id, Indicator indicator) → void

Register the given indicator with the actor/strategy to receive quote tick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for tick updates.
    *   **indicator** ([_Indicator_](/docs/latest/api_reference/indicators#nautilus_trader.indicators.Indicator)) – The indicator to register.

#### register\_indicator\_for\_trade\_ticks(self, InstrumentId instrument\_id, Indicator indicator) → void

Register the given indicator with the actor/strategy to receive trade tick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for tick updates.
    *   **indicator** (_indicator_) – The indicator to register.

#### register\_venue(self, SimulatedExchange exchange) → void

Register the given simulated exchange with the module.

*   **Parameters:** **exchange** ([_SimulatedExchange_](#nautilus_trader.backtest.engine.SimulatedExchange)) – The exchange to register.

#### register\_warning\_event(self, type event) → void

Register the given event type for warning log levels.

*   **Parameters:** **event** (_type_) – The event class to register.

#### registered\_indicators

Return the registered indicators for the strategy.

*   **Return type:** list\[[Indicator](/docs/latest/api_reference/indicators#nautilus_trader.indicators.Indicator)\]

#### request\_aggregated\_bars(self, list bar\_types, datetime start, datetime end=None, int limit=0, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool include\_external\_data=False, bool update\_subscriptions=False, bool update\_catalog=False, bool aggregate\_spread\_quotes=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request historical aggregated Bar data for multiple bar types. The first bar is used to determine which market data type will be queried. This can either be quotes, trades or bars. If bars are queried, the first bar type needs to have a composite bar that is external (i.e. not internal/aggregated). This external bar type will be queried.

If end is `None` then will request up to the most recent data.

Once the response is received, the bar data is forwarded from the message bus to the on\_historical\_data handler. Any tick data used for aggregation is also forwarded to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **bar\_types** (_list_ _\[_[_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType) _\]_) – The list of bar types for the request. Composite bars can also be used and need to figure in the list after a BarType on which it depends.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range. Should be left-inclusive (start <= value), but inclusiveness is not currently guaranteed.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time. Should be right-inclusive (value <= end), but inclusiveness is not currently guaranteed.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of data received (quote ticks, trade ticks or bars).
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **include\_external\_data** (_bool_ _,_ _default False_) – If True, includes the queried external data in the response.
    *   **update\_subscriptions** (_bool_ _,_ _default False_) – If True, persists the aggregator of each bar\_type so it’s up to date for a subsequent market data subscription.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **aggregate\_spread\_quotes** (_bool_ _,_ _default False_) – Whether to activate a spread quote aggregator from leg quotes. Only applicable when requesting quote ticks for spread instruments.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **TypeError** – If start is None.
    *   **ValueError** – If start is > current timestamp (now).
    *   **ValueError** – If end is > current timestamp (now).
    *   **ValueError** – If start is > end.
    *   **ValueError** – If bar\_types is empty.
    *   **TypeError** – If callback is not None and not of type Callable.
    *   **TypeError** – If bar\_types is empty or contains elements not of type BarType.

#### request\_bars(self, BarType bar\_type, datetime start, datetime end=None, int limit=0, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request historical Bar data.

If end is `None` then will request up to the most recent data.

Once the response is received, the bar data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the request.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range. Should be left-inclusive (start <= value), but inclusiveness is not currently guaranteed.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time. Should be right-inclusive (value <= end), but inclusiveness is not currently guaranteed.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of bars received.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **TypeError** – If start is None.
    *   **ValueError** – If start is > current timestamp (now).
    *   **ValueError** – If end is > current timestamp (now).
    *   **ValueError** – If start is > end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_data(self, DataType data\_type, ClientId client\_id, InstrumentId instrument\_id=None, datetime start=None, datetime end=None, int limit=0, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request custom data for the given data type from the given data client.

Once the response is received, the data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type for the request.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)) – The data client ID.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range. Cannot be None. Should be left-inclusive (start <= value), but inclusiveness is not currently guaranteed.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time. Should be right-inclusive (value <= end), but inclusiveness is not currently guaranteed.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of data points received.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **TypeError** – If start is None.
    *   **ValueError** – If start is > current timestamp (now).
    *   **ValueError** – If end is > current timestamp (now).
    *   **ValueError** – If start is > end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_instrument(self, InstrumentId instrument\_id, datetime start=None, datetime end=None, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request Instrument data for the given instrument ID.

If end is `None` then will request up to the most recent data.

Once the response is received, the instrument data is forwarded from the message bus to the on\_instrument handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the request.
    *   **start** (_datetime_ _,_ _optional_) – The start datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **ValueError** – If start is not None and > current timestamp (now).
    *   **ValueError** – If end is not None and > current timestamp (now).
    *   **ValueError** – If start and end are not None and start is >= end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_instruments(self, Venue venue, datetime start=None, datetime end=None, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request all Instrument data for the given venue.

If end is `None` then will request up to the most recent data.

Once the response is received, the instrument data is forwarded from the message bus to the on\_instrument handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the request.
    *   **start** (_datetime_ _,_ _optional_) – The start datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client:
        *   only\_last (default True) retains only the latest instrument record per instrument\_id, based on the most recent ts\_init.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **ValueError** – If start is not None and > current timestamp (now).
    *   **ValueError** – If end is not None and > current timestamp (now).
    *   **ValueError** – If start and end are not None and start is >= end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_join(self, tuple request\_ids, datetime start, datetime end=None, ClientId client\_id=None, Venue venue=None, callback: Callable\[\[UUID4\], None\] | None = None, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request a join of multiple data requests.

This method creates a RequestJoin message that will coordinate multiple sub-requests and combine their results.

*   **Parameters:**
    *   **request\_ids** (_tuple_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_) – The tuple of request IDs to join.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The data client ID for the request.
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue for the request.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters for the request.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **ValueError** – If both client\_id and venue are both `None` (not enough routing info).
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_order\_book\_depth(self, InstrumentId instrument\_id, datetime start, datetime end=None, int limit=0, int depth=10, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request historical OrderBookDepth10 snapshots.

Once the response is received, the order book depth data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the order book depths request.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of depth snapshots received.
    *   **depth** (_int_ _,_ _optional_) – The maximum depth for the returned order book data (default is 10).
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If None, it will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – If the data catalog should be updated with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **ValueError** – If the instrument\_id is None.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_order\_book\_snapshot(self, InstrumentId instrument\_id, int limit=0, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request an order book snapshot.

Once the response is received, the order book data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the order book snapshot request.
    *   **limit** (_int_ _,_ _optional_) – The limit on the depth of the order book snapshot.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If None, it will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **ValueError** – If the instrument\_id is None.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_quote\_ticks(self, InstrumentId instrument\_id, datetime start, datetime end=None, int limit=0, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool aggregate\_spread\_quotes=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request historical QuoteTick data.

If end is `None` then will request up to the most recent data.

Once the response is received, the quote tick data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument ID for the request.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range. Should be left-inclusive (start <= value), but inclusiveness is not currently guaranteed.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time. Should be right-inclusive (value <= end), but inclusiveness is not currently guaranteed.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of quote ticks received.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **aggregate\_spread\_quotes** (_bool_ _,_ _default False_) – Whether to activate a spread quote aggregator from leg quotes. Only applicable when the instrument\_id is a spread instrument.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **TypeError** – If start is None.
    *   **ValueError** – If start is > current timestamp (now).
    *   **ValueError** – If end is > current timestamp (now).
    *   **ValueError** – If start is > end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_trade\_ticks(self, InstrumentId instrument\_id, datetime start, datetime end=None, int limit=0, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request historical TradeTick data.

If end is `None` then will request up to the most recent data.

Once the response is received, the trade tick data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument ID for the request.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range. Should be left-inclusive (start <= value), but inclusiveness is not currently guaranteed.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time. Should be right-inclusive (value <= end), but inclusiveness is not currently guaranteed.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of trade ticks received.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **TypeError** – If start is None.
    *   **ValueError** – If start is > current timestamp (now).
    *   **ValueError** – If end is > current timestamp (now).
    *   **ValueError** – If start is > end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### reset(self) → void

#### resume(self) → void

Resume the component.

While executing on\_resume() any exception will be logged and reraised, then the component will remain in a `RESUMING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### run\_in\_executor(self, func: Callable\[..., Any\], tuple args=None, dict kwargs=None)

Schedules the callable func to be executed as fn(\*args, \*\*kwargs).

*   **Parameters:**
    *   **func** (_Callable_) – The function to be executed.
    *   **args** (_positional arguments_) – The positional arguments for the call to func.
    *   **kwargs** (_arbitrary keyword arguments_) – The keyword arguments for the call to func.
*   **Returns:** The unique task identifier for the execution. This also corresponds to any future objects memory address.
*   **Return type:** [TaskId](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)
*   **Raises:** **TypeError** – If func is not of type Callable.

#### save(self) → dict

Return the actor/strategy state dictionary to be saved.

Calls on\_save.

*   **Returns:** The strategy state to save.
*   **Return type:** dict\[str, bytes\]

#### WARNING

Exceptions raised will be caught, logged, and reraised.

#### shutdown\_system(self, str reason=None) → void

Initiate a system-wide shutdown by generating and publishing a ShutdownSystem command.

The command is handled by the system’s NautilusKernel, which will invoke either stop (synchronously) or stop\_async (asynchronously) depending on the execution context and the presence of an active event loop.

*   **Parameters:** **reason** (_str_ _,_ _optional_) – The reason for issuing the shutdown command.

#### start(self) → void

Start the component.

While executing on\_start() any exception will be logged and reraised, then the component will remain in a `STARTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### state

ComponentState

Return the components current state.

*   **Return type:** ComponentState
*   **Type:** Component.state

#### stop(self) → void

Stop the component.

While executing on\_stop() any exception will be logged and reraised, then the component will remain in a `STOPPING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### subscribe\_bars(self, BarType bar\_type, ClientId client\_id=None, bool update\_catalog=False, dict params=None) → void

Subscribe to streaming Bar data for the given bar type.

Once subscribed, any matching bar data published on the message bus is forwarded to the on\_bar handler.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_data(self, DataType data\_type, ClientId client\_id=None, InstrumentId instrument\_id=None, bool update\_catalog=False, dict params=None) → void

Subscribe to data of the given data type.

Once subscribed, any matching data published on the message bus is forwarded to the on\_data handler.

*   **Parameters:**
    *   **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The data client ID. If supplied then a Subscribe command will be sent to the corresponding data client.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_funding\_rates(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Subscribe to streaming FundingRateUpdate data for the given instrument ID.

Once subscribed, any matching funding rate updates published on the message bus are forwarded to the on\_funding\_rate handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_index\_prices(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Subscribe to streaming IndexPriceUpdate data for the given instrument ID.

Once subscribed, any matching index price updates published on the message bus are forwarded to the on\_index\_price handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_instrument(self, InstrumentId instrument\_id, ClientId client\_id=None, bool update\_catalog=False, dict params=None) → void

Subscribe to update Instrument data for the given instrument ID.

Once subscribed, any matching instrument data published on the message bus is forwarded to the on\_instrument handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_instrument\_close(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Subscribe to close updates for the given instrument ID.

Once subscribed, any matching instrument close data published on the message bus is forwarded to the on\_instrument\_close handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to status updates for.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_instrument\_status(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Subscribe to status updates for the given instrument ID.

Once subscribed, any matching instrument status data published on the message bus is forwarded to the on\_instrument\_status handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to status updates for.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_instruments(self, Venue venue, ClientId client\_id=None, bool update\_catalog=False, dict params=None) → void

Subscribe to update Instrument data for the given venue.

Once subscribed, any matching instrument data published on the message bus is forwarded the on\_instrument handler.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the subscription.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_mark\_prices(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Subscribe to streaming MarkPriceUpdate data for the given instrument ID.

Once subscribed, any matching mark price updates published on the message bus are forwarded to the on\_mark\_price handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_order\_book\_at\_interval(self, InstrumentId instrument\_id, BookType book\_type=BookType.L2\_MBP, int depth=0, int interval\_ms=1000, ClientId client\_id=None, dict params=None) → void

Subscribe to an OrderBook at a specified interval for the given instrument ID.

Once subscribed, any matching order book updates published on the message bus are forwarded to the on\_order\_book handler.

The DataEngine will only maintain one order book for each instrument. Because of this - the level, depth and params for the stream will be set as per the last subscription request (this will also affect all subscribers).

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument ID to subscribe to.
    *   **book\_type** (BookType {`L1_MBP`, `L2_MBP`, `L3_MBO`}) – The order book type.
    *   **depth** (_int_ _,_ _optional_) – The maximum depth for the order book. A depth of 0 is maximum depth.
    *   **interval\_ms** (_int_ _,_ _default 1000_) – The order book snapshot interval (milliseconds).
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Raises:**
    *   **ValueError** – If depth is negative (< 0).
    *   **ValueError** – If interval\_ms is not positive (> 0).

#### WARNING

Consider subscribing to order book deltas if you need intervals less than 100 milliseconds.

#### subscribe\_order\_book\_deltas(self, InstrumentId instrument\_id, BookType book\_type=BookType.L2\_MBP, int depth=0, ClientId client\_id=None, bool managed=True, bool pyo3\_conversion=False, dict params=None) → void

Subscribe to the order book data stream, being a snapshot then deltas for the given instrument ID.

Once subscribed, any matching order book data published on the message bus is forwarded to the on\_order\_book\_deltas handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument ID to subscribe to.
    *   **book\_type** (BookType {`L1_MBP`, `L2_MBP`, `L3_MBO`}) – The order book type.
    *   **depth** (_int_ _,_ _optional_) – The maximum depth for the order book. A depth of 0 is maximum depth.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **managed** (_bool_ _,_ _default True_) – If an order book should be managed by the data engine based on the subscribed feed.
    *   **pyo3\_conversion** (_bool_ _,_ _default False_) – If received deltas should be converted to nautilus\_pyo3.OrderBookDeltas prior to being passed to the on\_order\_book\_deltas handler.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_order\_book\_depth(self, InstrumentId instrument\_id, BookType book\_type=BookType.L2\_MBP, int depth=0, ClientId client\_id=None, bool managed=True, bool pyo3\_conversion=False, bool update\_catalog=False, dict params=None) → void

Subscribe to the order book depth stream for the given instrument ID.

Once subscribed, any matching order book data published on the message bus is forwarded to the on\_order\_book\_depth handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument ID to subscribe to.
    *   **book\_type** (BookType {`L1_MBP`, `L2_MBP`, `L3_MBO`}) – The order book type.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **managed** (_bool_ _,_ _default True_) – If an order book should be managed by the data engine based on the subscribed feed.
    *   **pyo3\_conversion** (_bool_ _,_ _default False_) – If received deltas should be converted to nautilus\_pyo3.OrderBookDepth prior to being passed to the on\_order\_book\_depth handler.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_order\_cancels(self, InstrumentId instrument\_id) → void

Subscribe to all order cancels for the given instrument ID.

Once subscribed, any matching order cancels published on the message bus are forwarded to the on\_order\_canceled handler.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to cancels for.

#### subscribe\_order\_fills(self, InstrumentId instrument\_id) → void

Subscribe to all order fills for the given instrument ID.

Once subscribed, any matching order fills published on the message bus are forwarded to the on\_order\_filled handler.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to fills for.

#### subscribe\_quote\_ticks(self, InstrumentId instrument\_id, ClientId client\_id=None, bool update\_catalog=False, bool aggregate\_spread\_quotes=False, dict params=None) → void

Subscribe to streaming QuoteTick data for the given instrument ID.

Once subscribed, any matching quote tick data published on the message bus is forwarded to the on\_quote\_tick handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **aggregate\_spread\_quotes** (_bool_ _,_ _default False_) – Whether to activate a spread quote aggregator from leg quotes. Only applicable when the instrument\_id is a spread instrument.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_signal(self, str name='') → void

Subscribe to a specific signal by name, or to all signals if no name is provided.

Once subscribed, any matching signal data published on the message bus is forwarded to the on\_signal handler.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The name of the signal to subscribe to. If not provided or an empty string is passed, the subscription will include all signals. The signal name is case-insensitive and will be capitalized (e.g., ‘example’ becomes ‘SignalExample\*’).

#### subscribe\_trade\_ticks(self, InstrumentId instrument\_id, ClientId client\_id=None, bool update\_catalog=False, dict params=None) → void

Subscribe to streaming TradeTick data for the given instrument ID.

Once subscribed, any matching trade tick data published on the message bus is forwarded to the on\_trade\_tick handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### to\_importable\_config(self) → [ImportableActorConfig](/docs/latest/api_reference/config#nautilus_trader.common.config.ImportableActorConfig)

Returns an importable configuration for this actor.

*   **Return type:** [ImportableActorConfig](/docs/latest/api_reference/config#nautilus_trader.common.config.ImportableActorConfig)

#### trader\_id

The trader ID associated with the component.

*   **Returns:** TraderId

#### type

The components type.

*   **Returns:** type

#### unsubscribe\_bars(self, BarType bar\_type, ClientId client\_id=None, dict params=None) → void

Unsubscribe from streaming Bar data for the given bar type.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_data(self, DataType data\_type, ClientId client\_id=None, InstrumentId instrument\_id=None, dict params=None) → void

Unsubscribe from data of the given data type.

*   **Parameters:**
    *   **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The data client ID. If supplied then an Unsubscribe command will be sent to the data client.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_funding\_rates(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from streaming FundingRateUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_index\_prices(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from streaming IndexPriceUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_instrument(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from update Instrument data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_instrument\_close(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from close updates for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from close updates for.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_instrument\_status(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from status updates for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from status updates for.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_instruments(self, Venue venue, ClientId client\_id=None, dict params=None) → void

Unsubscribe from update Instrument data for the given venue.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the subscription.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_mark\_prices(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from streaming MarkPriceUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_order\_book\_at\_interval(self, InstrumentId instrument\_id, int interval\_ms=1000, ClientId client\_id=None, dict params=None) → void

Unsubscribe from an OrderBook at a specified interval for the given instrument ID.

The interval must match the previously subscribed interval.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to subscribe to.
    *   **interval\_ms** (_int_ _,_ _default 1000_) – The order book snapshot interval (milliseconds).
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_order\_book\_deltas(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe the order book deltas stream for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_order\_book\_depth(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe the order book depth stream for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_order\_cancels(self, InstrumentId instrument\_id) → void

Unsubscribe from all order cancels for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from cancels for.

#### unsubscribe\_order\_fills(self, InstrumentId instrument\_id) → void

Unsubscribe from all order fills for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from fills for.

#### unsubscribe\_quote\_ticks(self, InstrumentId instrument\_id, ClientId client\_id=None, bool aggregate\_spread\_quotes=False, dict params=None) → void

Unsubscribe from streaming QuoteTick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **aggregate\_spread\_quotes** (_bool_ _,_ _default False_) – Whether to unsubscribe from a spread quote aggregator. Only applicable when the instrument\_id is a spread instrument.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_trade\_ticks(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from streaming TradeTick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument ID to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### update\_synthetic(self, SyntheticInstrument synthetic) → void

Update the synthetic instrument in the cache.

*   **Parameters:** **synthetic** ([_SyntheticInstrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)) – The synthetic instrument to update in the cache.
*   **Raises:** **KeyError** – If synthetic does not already exist in the cache.

## Class: SimulationModule

Bases: [`Actor`](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)

SimulationModule(config: SimulationModuleConfig)

The base class for all simulation modules.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### active\_task\_ids(self) → list

Return the active task identifiers.

*   **Return type:** list\[[TaskId](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)\]

#### add\_synthetic(self, SyntheticInstrument synthetic) → void

Add the created synthetic instrument to the cache.

*   **Parameters:** **synthetic** ([_SyntheticInstrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)) – The synthetic instrument to add to the cache.
*   **Raises:** **KeyError** – If synthetic is already in the cache.

#### cache

The read-only cache for the actor.

*   **Returns:** CacheFacade

#### cancel\_all\_tasks(self) → void

Cancel all queued and active tasks.

#### cancel\_task(self, task\_id: [TaskId](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)) → void

Cancel the task with the given task\_id (if queued or active).

If the task is not found then a warning is logged.

*   **Parameters:** **task\_id** ([_TaskId_](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)) – The task identifier.

#### clock

The actors clock.

*   **Returns:** Clock

#### config

The actors configuration.

*   **Returns:** NautilusConfig

#### degrade(self) → void

Degrade the component.

While executing on\_degrade() any exception will be logged and reraised, then the component will remain in a `DEGRADING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### deregister\_warning\_event(self, type event) → void

Deregister the given event type from warning log levels.

*   **Parameters:** **event** (_type_) – The event class to deregister.

#### dispose(self) → void

Dispose of the component.

While executing on\_dispose() any exception will be logged and reraised, then the component will remain in a `DISPOSING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### exchange

#### fault(self) → void

Fault the component.

Calling this method multiple times has the same effect as calling it once (it is idempotent). Once called, it cannot be reversed, and no other methods should be called on this instance.

While executing on\_fault() any exception will be logged and reraised, then the component will remain in a `FAULTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the components class.

*   **Return type:** str

#### greeks

The read-only greeks calculator for the actor.

*   **Returns:** GreeksCalculator

#### handle\_bar(self, Bar bar, bool historical=False) → void

Handle the given bar data.

If state is `RUNNING` then passes to on\_bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_data(self, Data data) → void

Handle the given data.

If state is `RUNNING` then passes to on\_data.

*   **Parameters:** **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The data received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_event(self, Event event) → void

Handle the given event.

If state is `RUNNING` then passes to on\_event.

*   **Parameters:** **event** ([_Event_](/docs/latest/api_reference/core#nautilus_trader.core.Event)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_funding\_rate(self, FundingRateUpdate funding\_rate) → void

Handle the given funding rate update.

If state is `RUNNING` then passes to on\_funding\_rate.

*   **Parameters:** **funding\_rate** ([_FundingRateUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.FundingRateUpdate)) – The funding rate update received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_historical\_bar(self, Bar bar) → void

#### handle\_historical\_data(self, data) → void

Handle the given historical data.

*   **Parameters:** **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The historical data received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_historical\_order\_book\_depth(self, OrderBookDepth10 depth) → void

#### handle\_historical\_quote\_tick(self, QuoteTick tick) → void

#### handle\_historical\_trade\_tick(self, TradeTick tick) → void

#### handle\_index\_price(self, IndexPriceUpdate index\_price) → void

Handle the given index price update.

If state is `RUNNING` then passes to on\_index\_price.

*   **Parameters:** **index\_price** ([_IndexPriceUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.IndexPriceUpdate)) – The index price update received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_instrument(self, Instrument instrument) → void

Handle the given instrument.

Passes to on\_instrument if state is `RUNNING`.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_instrument\_close(self, InstrumentClose update) → void

Handle the given instrument close update.

If state is `RUNNING` then passes to on\_instrument\_close.

*   **Parameters:** **update** ([_InstrumentClose_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentClose)) – The update received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_instrument\_status(self, InstrumentStatus data) → void

Handle the given instrument status update.

If state is `RUNNING` then passes to on\_instrument\_status.

*   **Parameters:** **data** ([_InstrumentStatus_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentStatus)) – The status update received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_mark\_price(self, MarkPriceUpdate mark\_price) → void

Handle the given mark price update.

If state is `RUNNING` then passes to on\_mark\_price.

*   **Parameters:** **mark\_price** ([_MarkPriceUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.MarkPriceUpdate)) – The mark price update received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_order\_book(self, OrderBook order\_book) → void

Handle the given order book.

Passes to on\_order\_book if state is `RUNNING`.

*   **Parameters:** **order\_book** ([_OrderBook_](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)) – The order book received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_order\_book\_deltas(self, deltas) → void

Handle the given order book deltas.

Passes to on\_order\_book\_deltas if state is `RUNNING`. The deltas will be nautilus\_pyo3.OrderBookDeltas if the pyo3\_conversion flag was set for the subscription.

*   **Parameters:** **deltas** ([_OrderBookDeltas_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDeltas) _or_ _nautilus\_pyo3.OrderBookDeltas_) – The order book deltas received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_order\_book\_depth(self, OrderBookDepth10 depth, bool historical=False) → void

Handle the given order book depth

Passes to on\_order\_book\_depth if state is `RUNNING`.

*   **Parameters:** **depth** ([_OrderBookDepth10_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDepth10)) – The order book depth received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_quote\_tick(self, QuoteTick tick, bool historical=False) → void

Handle the given quote tick.

If state is `RUNNING` then passes to on\_quote\_tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_signal(self, Data signal) → void

Handle the given signal.

If state is `RUNNING` then passes to on\_signal.

*   **Parameters:** **signal** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The signal received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_trade\_tick(self, TradeTick tick, bool historical=False) → void

Handle the given trade tick.

If state is `RUNNING` then passes to on\_trade\_tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick received.

#### WARNING

System method (not intended to be called by user code).

#### has\_active\_tasks(self) → bool

Return a value indicating whether there are any active tasks.

*   **Return type:** bool

#### has\_any\_tasks(self) → bool

Return a value indicating whether there are any queued OR active tasks.

*   **Return type:** bool

#### has\_pending\_requests(self) → bool

Return whether the actor is pending processing for any requests.

*   **Returns:** True if any requests are pending, else False.
*   **Return type:** bool

#### has\_queued\_tasks(self) → bool

Return a value indicating whether there are any queued tasks.

*   **Return type:** bool

#### id

The components ID.

*   **Returns:** ComponentId

#### indicators\_initialized(self) → bool

Return a value indicating whether all indicators are initialized.

*   **Returns:** True if all initialized, else False
*   **Return type:** bool

#### is\_degraded

bool

Return whether the current component state is `DEGRADED`.

*   **Return type:** bool
*   **Type:** Component.is\_degraded

#### is\_disposed

bool

Return whether the current component state is `DISPOSED`.

*   **Return type:** bool
*   **Type:** Component.is\_disposed

#### is\_faulted

bool

Return whether the current component state is `FAULTED`.

*   **Return type:** bool
*   **Type:** Component.is\_faulted

#### is\_initialized

bool

Return whether the component has been initialized (component.state >= `INITIALIZED`).

*   **Return type:** bool
*   **Type:** Component.is\_initialized

#### is\_pending\_request(self, UUID4 request\_id) → bool

Return whether the request for the given identifier is pending processing.

*   **Parameters:** **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The request ID to check.
*   **Returns:** True if request is pending, else False.
*   **Return type:** bool

#### is\_running

bool

Return whether the current component state is `RUNNING`.

*   **Return type:** bool
*   **Type:** Component.is\_running

#### is\_stopped

bool

Return whether the current component state is `STOPPED`.

*   **Return type:** bool
*   **Type:** Component.is\_stopped

#### load(self, dict state) → void

Load the actor/strategy state from the give state dictionary.

Calls on\_load and passes the state.

*   **Parameters:** **state** (_dict_ \*\[\*_str_ _,_ _bytes_ _\]_) – The strategy state to load.

#### WARNING

Exceptions raised will be caught, logged, and reraised.

#### log

The actors logger.

*   **Returns:** Logger

#### log\_diagnostics(self, Logger logger) → void

Abstract method (implement in subclass).

#### msgbus

The message bus for the actor (if registered).

*   **Returns:** MessageBus or `None`

#### on\_bar(self, Bar bar) → void

Actions to be performed when running and receives a bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar received.

#### WARNING

System method (not intended to be called by user code).

#### on\_data(self, data) → void

Actions to be performed when running and receives data.

*   **Parameters:** **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The data received.

#### WARNING

System method (not intended to be called by user code).

#### on\_degrade(self) → void

Actions to be performed on degrade.

#### WARNING

System method (not intended to be called by user code).

Should be overridden in the actor implementation.

#### on\_dispose(self) → void

Actions to be performed on dispose.

Cleanup/release any resources used here.

#### WARNING

System method (not intended to be called by user code).

#### on\_event(self, Event event) → void

Actions to be performed running and receives an event.

*   **Parameters:** **event** ([_Event_](/docs/latest/api_reference/core#nautilus_trader.core.Event)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_fault(self) → void

Actions to be performed on fault.

Cleanup any resources used by the actor here.

#### WARNING

System method (not intended to be called by user code).

Should be overridden in the actor implementation.

#### on\_funding\_rate(self, FundingRateUpdate funding\_rate) → void

Actions to be performed when running and receives a funding rate update.

*   **Parameters:** **funding\_rate** ([_FundingRateUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.FundingRateUpdate)) – The funding rate update received.

#### WARNING

System method (not intended to be called by user code).

#### on\_historical\_data(self, data) → void

Actions to be performed when running and receives historical data.

*   **Parameters:** **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The historical data received.

#### WARNING

System method (not intended to be called by user code).

#### on\_index\_price(self, IndexPriceUpdate index\_price) → void

Actions to be performed when running and receives an index price update.

*   **Parameters:** **index\_price** ([_IndexPriceUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.IndexPriceUpdate)) – The index price update received.

#### WARNING

System method (not intended to be called by user code).

#### on\_instrument(self, Instrument instrument) → void

Actions to be performed when running and receives an instrument.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument received.

#### WARNING

System method (not intended to be called by user code).

#### on\_instrument\_close(self, InstrumentClose update) → void

Actions to be performed when running and receives an instrument close update.

*   **Parameters:** **update** ([_InstrumentClose_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentClose)) – The instrument close received.

#### WARNING

System method (not intended to be called by user code).

#### on\_instrument\_status(self, InstrumentStatus data) → void

Actions to be performed when running and receives an instrument status update.

*   **Parameters:** **data** ([_InstrumentStatus_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentStatus)) – The instrument status update received.

#### WARNING

System method (not intended to be called by user code).

#### on\_load(self, dict state) → void

Actions to be performed when the actor state is loaded.

Saved state values will be contained in the give state dictionary.

*   **Parameters:** **state** (_dict_ \*\[\*_str_ _,_ _bytes_ _\]_) – The strategy state to load.

#### WARNING

System method (not intended to be called by user code).

#### on\_mark\_price(self, MarkPriceUpdate mark\_price) → void

Actions to be performed when running and receives a mark price update.

*   **Parameters:** **mark\_price** ([_MarkPriceUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.MarkPriceUpdate)) – The mark price update received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_book(self, OrderBook order\_book) → void

Actions to be performed when running and receives an order book.

*   **Parameters:** **order\_book** ([_OrderBook_](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)) – The order book received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_book\_deltas(self, deltas) → void

Actions to be performed when running and receives order book deltas.

*   **Parameters:** **deltas** ([_OrderBookDeltas_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDeltas) _or_ _nautilus\_pyo3.OrderBookDeltas_) – The order book deltas received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_book\_depth(self, depth) → void

Actions to be performed when running and receives an order book depth.

*   **Parameters:** **depth** ([_OrderBookDepth10_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDepth10)) – The order book depth received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_canceled(self, OrderCanceled event) → void

Actions to be performed when running and receives an order canceled event.

*   **Parameters:** **event** ([_OrderCanceled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderCanceled)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_filled(self, OrderFilled event) → void

Actions to be performed when running and receives an order filled event.

*   **Parameters:** **event** ([_OrderFilled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderFilled)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_quote\_tick(self, QuoteTick tick) → void

Actions to be performed when running and receives a quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick received.

#### WARNING

System method (not intended to be called by user code).

#### on\_reset(self) → void

Actions to be performed on reset.

#### WARNING

System method (not intended to be called by user code).

Should be overridden in a user implementation.

#### on\_resume(self) → void

Actions to be performed on resume.

#### WARNING

System method (not intended to be called by user code).

#### on\_save(self) → dict

Actions to be performed when the actor state is saved.

Create and return a state dictionary of values to be saved.

*   **Returns:** The strategy state to save.
*   **Return type:** dict\[str, bytes\]

#### WARNING

System method (not intended to be called by user code).

#### on\_signal(self, signal) → void

Actions to be performed when running and receives signal data.

*   **Parameters:** **signal** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The signal received.

#### WARNING

System method (not intended to be called by user code).

#### on\_start(self) → void

Actions to be performed on start.

The intent is that this method is called once per trading ‘run’, when initially starting.

It is recommended to subscribe/request for data here.

#### WARNING

System method (not intended to be called by user code).

Should be overridden in a user implementation.

#### on\_stop(self) → void

Actions to be performed on stop.

The intent is that this method is called to pause, or when done for day.

#### WARNING

System method (not intended to be called by user code).

Should be overridden in a user implementation.

#### on\_trade\_tick(self, TradeTick tick) → void

Actions to be performed when running and receives a trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick received.

#### WARNING

System method (not intended to be called by user code).

#### pending\_requests(self) → set

Return the request IDs which are currently pending processing.

*   **Return type:** set\[[UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)\]

#### portfolio

The read-only portfolio for the actor.

*   **Returns:** PortfolioFacade

#### pre\_process(self, Data data) → void

Abstract method pre\_process (implement in subclass).

#### process(self, uint64\_t ts\_now) → void

Abstract method (implement in subclass).

#### publish\_data(self, DataType data\_type, Data data) → void

Publish the given data to the message bus.

*   **Parameters:**
    *   **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type being published.
    *   **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The data to publish.

#### publish\_signal(self, str name, value, uint64\_t ts\_event=0) → void

Publish the given value as a signal to the message bus.

*   **Parameters:**
    *   **name** (_str_) – The name of the signal being published. The signal name will be converted to title case, with each word capitalized (e.g., ‘example’ becomes ‘SignalExample’).
    *   **value** (_object_) – The signal data to publish.
    *   **ts\_event** (_uint64\_t_ _,_ _optional_) – UNIX timestamp (nanoseconds) when the signal event occurred. If `None` then will timestamp current time.

#### queue\_for\_executor(self, func: Callable\[..., Any\], tuple args=None, dict kwargs=None)

Queues the callable func to be executed as fn(\*args, \*\*kwargs) sequentially.

*   **Parameters:**
    *   **func** (_Callable_) – The function to be executed.
    *   **args** (_positional arguments_) – The positional arguments for the call to func.
    *   **kwargs** (_arbitrary keyword arguments_) – The keyword arguments for the call to func.
*   **Raises:** **TypeError** – If func is not of type Callable.

#### queued\_task\_ids(self) → list

Return the queued task identifiers.

*   **Return type:** list\[[TaskId](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)\]

#### register\_base(self, PortfolioFacade portfolio, MessageBus msgbus, CacheFacade cache, Clock clock) → void

Register with a trader.

*   **Parameters:**
    *   **portfolio** ([_PortfolioFacade_](/docs/latest/api_reference/portfolio#nautilus_trader.portfolio.PortfolioFacade)) – The read-only portfolio for the actor.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the actor.
    *   **cache** ([_CacheFacade_](/docs/latest/api_reference/cache#nautilus_trader.cache.base.CacheFacade)) – The read-only cache for the actor.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the actor.

#### WARNING

System method (not intended to be called by user code).

#### register\_executor(self, loop: asyncio.AbstractEventLoop, executor: Executor) → void

Register the given Executor for the actor.

*   **Parameters:**
    *   **loop** (_asyncio.AbstractEventLoop_) – The event loop of the application.
    *   **executor** (_concurrent.futures.Executor_) – The executor to register.
*   **Raises:** **TypeError** – If executor is not of type concurrent.futures.Executor

#### register\_indicator\_for\_bars(self, BarType bar\_type, Indicator indicator) → void

Register the given indicator with the actor/strategy to receive bar data for the given bar type.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for bar updates.
    *   **indicator** ([_Indicator_](/docs/latest/api_reference/indicators#nautilus_trader.indicators.Indicator)) – The indicator to register.

#### register\_indicator\_for\_quote\_ticks(self, InstrumentId instrument\_id, Indicator indicator) → void

Register the given indicator with the actor/strategy to receive quote tick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for tick updates.
    *   **indicator** ([_Indicator_](/docs/latest/api_reference/indicators#nautilus_trader.indicators.Indicator)) – The indicator to register.

#### register\_indicator\_for\_trade\_ticks(self, InstrumentId instrument\_id, Indicator indicator) → void

Register the given indicator with the actor/strategy to receive trade tick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for tick updates.
    *   **indicator** (_indicator_) – The indicator to register.

#### register\_venue(self, SimulatedExchange exchange) → void

Register the given simulated exchange with the module.

*   **Parameters:** **exchange** ([_SimulatedExchange_](#nautilus_trader.backtest.engine.SimulatedExchange)) – The exchange to register.

#### register\_warning\_event(self, type event) → void

Register the given event type for warning log levels.

*   **Parameters:** **event** (_type_) – The event class to register.

#### registered\_indicators

Return the registered indicators for the strategy.

*   **Return type:** list\[[Indicator](/docs/latest/api_reference/indicators#nautilus_trader.indicators.Indicator)\]

#### request\_aggregated\_bars(self, list bar\_types, datetime start, datetime end=None, int limit=0, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool include\_external\_data=False, bool update\_subscriptions=False, bool update\_catalog=False, bool aggregate\_spread\_quotes=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request historical aggregated Bar data for multiple bar types. The first bar is used to determine which market data type will be queried. This can either be quotes, trades or bars. If bars are queried, the first bar type needs to have a composite bar that is external (i.e. not internal/aggregated). This external bar type will be queried.

If end is `None` then will request up to the most recent data.

Once the response is received, the bar data is forwarded from the message bus to the on\_historical\_data handler. Any tick data used for aggregation is also forwarded to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **bar\_types** (_list_ _\[_[_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType) _\]_) – The list of bar types for the request. Composite bars can also be used and need to figure in the list after a BarType on which it depends.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range. Should be left-inclusive (start <= value), but inclusiveness is not currently guaranteed.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time. Should be right-inclusive (value <= end), but inclusiveness is not currently guaranteed.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of data received (quote ticks, trade ticks or bars).
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **include\_external\_data** (_bool_ _,_ _default False_) – If True, includes the queried external data in the response.
    *   **update\_subscriptions** (_bool_ _,_ _default False_) – If True, persists the aggregator of each bar\_type so it’s up to date for a subsequent market data subscription.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **aggregate\_spread\_quotes** (_bool_ _,_ _default False_) – Whether to activate a spread quote aggregator from leg quotes. Only applicable when requesting quote ticks for spread instruments.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **TypeError** – If start is None.
    *   **ValueError** – If start is > current timestamp (now).
    *   **ValueError** – If end is > current timestamp (now).
    *   **ValueError** – If start is > end.
    *   **ValueError** – If bar\_types is empty.
    *   **TypeError** – If callback is not None and not of type Callable.
    *   **TypeError** – If bar\_types is empty or contains elements not of type BarType.

#### request\_bars(self, BarType bar\_type, datetime start, datetime end=None, int limit=0, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request historical Bar data.

If end is `None` then will request up to the most recent data.

Once the response is received, the bar data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the request.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range. Should be left-inclusive (start <= value), but inclusiveness is not currently guaranteed.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time. Should be right-inclusive (value <= end), but inclusiveness is not currently guaranteed.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of bars received.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **TypeError** – If start is None.
    *   **ValueError** – If start is > current timestamp (now).
    *   **ValueError** – If end is > current timestamp (now).
    *   **ValueError** – If start is > end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_data(self, DataType data\_type, ClientId client\_id, InstrumentId instrument\_id=None, datetime start=None, datetime end=None, int limit=0, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request custom data for the given data type from the given data client.

Once the response is received, the data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type for the request.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)) – The data client ID.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range. Cannot be None. Should be left-inclusive (start <= value), but inclusiveness is not currently guaranteed.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time. Should be right-inclusive (value <= end), but inclusiveness is not currently guaranteed.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of data points received.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **TypeError** – If start is None.
    *   **ValueError** – If start is > current timestamp (now).
    *   **ValueError** – If end is > current timestamp (now).
    *   **ValueError** – If start is > end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_instrument(self, InstrumentId instrument\_id, datetime start=None, datetime end=None, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request Instrument data for the given instrument ID.

If end is `None` then will request up to the most recent data.

Once the response is received, the instrument data is forwarded from the message bus to the on\_instrument handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the request.
    *   **start** (_datetime_ _,_ _optional_) – The start datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **ValueError** – If start is not None and > current timestamp (now).
    *   **ValueError** – If end is not None and > current timestamp (now).
    *   **ValueError** – If start and end are not None and start is >= end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_instruments(self, Venue venue, datetime start=None, datetime end=None, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request all Instrument data for the given venue.

If end is `None` then will request up to the most recent data.

Once the response is received, the instrument data is forwarded from the message bus to the on\_instrument handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the request.
    *   **start** (_datetime_ _,_ _optional_) – The start datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client:
        *   only\_last (default True) retains only the latest instrument record per instrument\_id, based on the most recent ts\_init.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **ValueError** – If start is not None and > current timestamp (now).
    *   **ValueError** – If end is not None and > current timestamp (now).
    *   **ValueError** – If start and end are not None and start is >= end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_join(self, tuple request\_ids, datetime start, datetime end=None, ClientId client\_id=None, Venue venue=None, callback: Callable\[\[UUID4\], None\] | None = None, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request a join of multiple data requests.

This method creates a RequestJoin message that will coordinate multiple sub-requests and combine their results.

*   **Parameters:**
    *   **request\_ids** (_tuple_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_) – The tuple of request IDs to join.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The data client ID for the request.
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue for the request.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters for the request.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **ValueError** – If both client\_id and venue are both `None` (not enough routing info).
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_order\_book\_depth(self, InstrumentId instrument\_id, datetime start, datetime end=None, int limit=0, int depth=10, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request historical OrderBookDepth10 snapshots.

Once the response is received, the order book depth data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the order book depths request.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of depth snapshots received.
    *   **depth** (_int_ _,_ _optional_) – The maximum depth for the returned order book data (default is 10).
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If None, it will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – If the data catalog should be updated with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **ValueError** – If the instrument\_id is None.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_order\_book\_snapshot(self, InstrumentId instrument\_id, int limit=0, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request an order book snapshot.

Once the response is received, the order book data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the order book snapshot request.
    *   **limit** (_int_ _,_ _optional_) – The limit on the depth of the order book snapshot.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If None, it will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **ValueError** – If the instrument\_id is None.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_quote\_ticks(self, InstrumentId instrument\_id, datetime start, datetime end=None, int limit=0, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool aggregate\_spread\_quotes=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request historical QuoteTick data.

If end is `None` then will request up to the most recent data.

Once the response is received, the quote tick data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument ID for the request.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range. Should be left-inclusive (start <= value), but inclusiveness is not currently guaranteed.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time. Should be right-inclusive (value <= end), but inclusiveness is not currently guaranteed.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of quote ticks received.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **aggregate\_spread\_quotes** (_bool_ _,_ _default False_) – Whether to activate a spread quote aggregator from leg quotes. Only applicable when the instrument\_id is a spread instrument.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **TypeError** – If start is None.
    *   **ValueError** – If start is > current timestamp (now).
    *   **ValueError** – If end is > current timestamp (now).
    *   **ValueError** – If start is > end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_trade\_ticks(self, InstrumentId instrument\_id, datetime start, datetime end=None, int limit=0, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request historical TradeTick data.

If end is `None` then will request up to the most recent data.

Once the response is received, the trade tick data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument ID for the request.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range. Should be left-inclusive (start <= value), but inclusiveness is not currently guaranteed.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time. Should be right-inclusive (value <= end), but inclusiveness is not currently guaranteed.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of trade ticks received.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **TypeError** – If start is None.
    *   **ValueError** – If start is > current timestamp (now).
    *   **ValueError** – If end is > current timestamp (now).
    *   **ValueError** – If start is > end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### reset(self) → void

Abstract method (implement in subclass).

#### resume(self) → void

Resume the component.

While executing on\_resume() any exception will be logged and reraised, then the component will remain in a `RESUMING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### run\_in\_executor(self, func: Callable\[..., Any\], tuple args=None, dict kwargs=None)

Schedules the callable func to be executed as fn(\*args, \*\*kwargs).

*   **Parameters:**
    *   **func** (_Callable_) – The function to be executed.
    *   **args** (_positional arguments_) – The positional arguments for the call to func.
    *   **kwargs** (_arbitrary keyword arguments_) – The keyword arguments for the call to func.
*   **Returns:** The unique task identifier for the execution. This also corresponds to any future objects memory address.
*   **Return type:** [TaskId](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)
*   **Raises:** **TypeError** – If func is not of type Callable.

#### save(self) → dict

Return the actor/strategy state dictionary to be saved.

Calls on\_save.

*   **Returns:** The strategy state to save.
*   **Return type:** dict\[str, bytes\]

#### WARNING

Exceptions raised will be caught, logged, and reraised.

#### shutdown\_system(self, str reason=None) → void

Initiate a system-wide shutdown by generating and publishing a ShutdownSystem command.

The command is handled by the system’s NautilusKernel, which will invoke either stop (synchronously) or stop\_async (asynchronously) depending on the execution context and the presence of an active event loop.

*   **Parameters:** **reason** (_str_ _,_ _optional_) – The reason for issuing the shutdown command.

#### start(self) → void

Start the component.

While executing on\_start() any exception will be logged and reraised, then the component will remain in a `STARTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### state

ComponentState

Return the components current state.

*   **Return type:** ComponentState
*   **Type:** Component.state

#### stop(self) → void

Stop the component.

While executing on\_stop() any exception will be logged and reraised, then the component will remain in a `STOPPING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### subscribe\_bars(self, BarType bar\_type, ClientId client\_id=None, bool update\_catalog=False, dict params=None) → void

Subscribe to streaming Bar data for the given bar type.

Once subscribed, any matching bar data published on the message bus is forwarded to the on\_bar handler.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_data(self, DataType data\_type, ClientId client\_id=None, InstrumentId instrument\_id=None, bool update\_catalog=False, dict params=None) → void

Subscribe to data of the given data type.

Once subscribed, any matching data published on the message bus is forwarded to the on\_data handler.

*   **Parameters:**
    *   **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The data client ID. If supplied then a Subscribe command will be sent to the corresponding data client.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_funding\_rates(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Subscribe to streaming FundingRateUpdate data for the given instrument ID.

Once subscribed, any matching funding rate updates published on the message bus are forwarded to the on\_funding\_rate handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_index\_prices(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Subscribe to streaming IndexPriceUpdate data for the given instrument ID.

Once subscribed, any matching index price updates published on the message bus are forwarded to the on\_index\_price handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_instrument(self, InstrumentId instrument\_id, ClientId client\_id=None, bool update\_catalog=False, dict params=None) → void

Subscribe to update Instrument data for the given instrument ID.

Once subscribed, any matching instrument data published on the message bus is forwarded to the on\_instrument handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_instrument\_close(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Subscribe to close updates for the given instrument ID.

Once subscribed, any matching instrument close data published on the message bus is forwarded to the on\_instrument\_close handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to status updates for.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_instrument\_status(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Subscribe to status updates for the given instrument ID.

Once subscribed, any matching instrument status data published on the message bus is forwarded to the on\_instrument\_status handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to status updates for.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_instruments(self, Venue venue, ClientId client\_id=None, bool update\_catalog=False, dict params=None) → void

Subscribe to update Instrument data for the given venue.

Once subscribed, any matching instrument data published on the message bus is forwarded the on\_instrument handler.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the subscription.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_mark\_prices(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Subscribe to streaming MarkPriceUpdate data for the given instrument ID.

Once subscribed, any matching mark price updates published on the message bus are forwarded to the on\_mark\_price handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_order\_book\_at\_interval(self, InstrumentId instrument\_id, BookType book\_type=BookType.L2\_MBP, int depth=0, int interval\_ms=1000, ClientId client\_id=None, dict params=None) → void

Subscribe to an OrderBook at a specified interval for the given instrument ID.

Once subscribed, any matching order book updates published on the message bus are forwarded to the on\_order\_book handler.

The DataEngine will only maintain one order book for each instrument. Because of this - the level, depth and params for the stream will be set as per the last subscription request (this will also affect all subscribers).

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument ID to subscribe to.
    *   **book\_type** (BookType {`L1_MBP`, `L2_MBP`, `L3_MBO`}) – The order book type.
    *   **depth** (_int_ _,_ _optional_) – The maximum depth for the order book. A depth of 0 is maximum depth.
    *   **interval\_ms** (_int_ _,_ _default 1000_) – The order book snapshot interval (milliseconds).
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Raises:**
    *   **ValueError** – If depth is negative (< 0).
    *   **ValueError** – If interval\_ms is not positive (> 0).

#### WARNING

Consider subscribing to order book deltas if you need intervals less than 100 milliseconds.

#### subscribe\_order\_book\_deltas(self, InstrumentId instrument\_id, BookType book\_type=BookType.L2\_MBP, int depth=0, ClientId client\_id=None, bool managed=True, bool pyo3\_conversion=False, dict params=None) → void

Subscribe to the order book data stream, being a snapshot then deltas for the given instrument ID.

Once subscribed, any matching order book data published on the message bus is forwarded to the on\_order\_book\_deltas handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument ID to subscribe to.
    *   **book\_type** (BookType {`L1_MBP`, `L2_MBP`, `L3_MBO`}) – The order book type.
    *   **depth** (_int_ _,_ _optional_) – The maximum depth for the order book. A depth of 0 is maximum depth.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **managed** (_bool_ _,_ _default True_) – If an order book should be managed by the data engine based on the subscribed feed.
    *   **pyo3\_conversion** (_bool_ _,_ _default False_) – If received deltas should be converted to nautilus\_pyo3.OrderBookDeltas prior to being passed to the on\_order\_book\_deltas handler.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_order\_book\_depth(self, InstrumentId instrument\_id, BookType book\_type=BookType.L2\_MBP, int depth=0, ClientId client\_id=None, bool managed=True, bool pyo3\_conversion=False, bool update\_catalog=False, dict params=None) → void

Subscribe to the order book depth stream for the given instrument ID.

Once subscribed, any matching order book data published on the message bus is forwarded to the on\_order\_book\_depth handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument ID to subscribe to.
    *   **book\_type** (BookType {`L1_MBP`, `L2_MBP`, `L3_MBO`}) – The order book type.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **managed** (_bool_ _,_ _default True_) – If an order book should be managed by the data engine based on the subscribed feed.
    *   **pyo3\_conversion** (_bool_ _,_ _default False_) – If received deltas should be converted to nautilus\_pyo3.OrderBookDepth prior to being passed to the on\_order\_book\_depth handler.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_order\_cancels(self, InstrumentId instrument\_id) → void

Subscribe to all order cancels for the given instrument ID.

Once subscribed, any matching order cancels published on the message bus are forwarded to the on\_order\_canceled handler.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to cancels for.

#### subscribe\_order\_fills(self, InstrumentId instrument\_id) → void

Subscribe to all order fills for the given instrument ID.

Once subscribed, any matching order fills published on the message bus are forwarded to the on\_order\_filled handler.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to fills for.

#### subscribe\_quote\_ticks(self, InstrumentId instrument\_id, ClientId client\_id=None, bool update\_catalog=False, bool aggregate\_spread\_quotes=False, dict params=None) → void

Subscribe to streaming QuoteTick data for the given instrument ID.

Once subscribed, any matching quote tick data published on the message bus is forwarded to the on\_quote\_tick handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **aggregate\_spread\_quotes** (_bool_ _,_ _default False_) – Whether to activate a spread quote aggregator from leg quotes. Only applicable when the instrument\_id is a spread instrument.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_signal(self, str name='') → void

Subscribe to a specific signal by name, or to all signals if no name is provided.

Once subscribed, any matching signal data published on the message bus is forwarded to the on\_signal handler.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The name of the signal to subscribe to. If not provided or an empty string is passed, the subscription will include all signals. The signal name is case-insensitive and will be capitalized (e.g., ‘example’ becomes ‘SignalExample\*’).

#### subscribe\_trade\_ticks(self, InstrumentId instrument\_id, ClientId client\_id=None, bool update\_catalog=False, dict params=None) → void

Subscribe to streaming TradeTick data for the given instrument ID.

Once subscribed, any matching trade tick data published on the message bus is forwarded to the on\_trade\_tick handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### to\_importable\_config(self) → [ImportableActorConfig](/docs/latest/api_reference/config#nautilus_trader.common.config.ImportableActorConfig)

Returns an importable configuration for this actor.

*   **Return type:** [ImportableActorConfig](/docs/latest/api_reference/config#nautilus_trader.common.config.ImportableActorConfig)

#### trader\_id

The trader ID associated with the component.

*   **Returns:** TraderId

#### type

The components type.

*   **Returns:** type

#### unsubscribe\_bars(self, BarType bar\_type, ClientId client\_id=None, dict params=None) → void

Unsubscribe from streaming Bar data for the given bar type.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_data(self, DataType data\_type, ClientId client\_id=None, InstrumentId instrument\_id=None, dict params=None) → void

Unsubscribe from data of the given data type.

*   **Parameters:**
    *   **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The data client ID. If supplied then an Unsubscribe command will be sent to the data client.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_funding\_rates(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from streaming FundingRateUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_index\_prices(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from streaming IndexPriceUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_instrument(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from update Instrument data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_instrument\_close(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from close updates for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from close updates for.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_instrument\_status(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from status updates for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from status updates for.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_instruments(self, Venue venue, ClientId client\_id=None, dict params=None) → void

Unsubscribe from update Instrument data for the given venue.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the subscription.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_mark\_prices(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from streaming MarkPriceUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_order\_book\_at\_interval(self, InstrumentId instrument\_id, int interval\_ms=1000, ClientId client\_id=None, dict params=None) → void

Unsubscribe from an OrderBook at a specified interval for the given instrument ID.

The interval must match the previously subscribed interval.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to subscribe to.
    *   **interval\_ms** (_int_ _,_ _default 1000_) – The order book snapshot interval (milliseconds).
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_order\_book\_deltas(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe the order book deltas stream for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_order\_book\_depth(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe the order book depth stream for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_order\_cancels(self, InstrumentId instrument\_id) → void

Unsubscribe from all order cancels for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from cancels for.

#### unsubscribe\_order\_fills(self, InstrumentId instrument\_id) → void

Unsubscribe from all order fills for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from fills for.

#### unsubscribe\_quote\_ticks(self, InstrumentId instrument\_id, ClientId client\_id=None, bool aggregate\_spread\_quotes=False, dict params=None) → void

Unsubscribe from streaming QuoteTick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **aggregate\_spread\_quotes** (_bool_ _,_ _default False_) – Whether to unsubscribe from a spread quote aggregator. Only applicable when the instrument\_id is a spread instrument.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_trade\_ticks(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from streaming TradeTick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument ID to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### update\_synthetic(self, SyntheticInstrument synthetic) → void

Update the synthetic instrument in the cache.

*   **Parameters:** **synthetic** ([_SyntheticInstrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)) – The synthetic instrument to update in the cache.
*   **Raises:** **KeyError** – If synthetic does not already exist in the cache.

## Class: BacktestNode

Bases: `object`

Provides a node for orchestrating groups of backtest runs.

*   **Parameters:** **configs** (_list_ _\[_[_BacktestRunConfig_](/docs/latest/api_reference/config#nautilus_trader.backtest.config.BacktestRunConfig) _\]_) – The backtest run configurations.
*   **Raises:**
    *   **ValueError** – If configs is `None` or empty.
    *   **ValueError** – If configs contains a type other than BacktestRunConfig.

### _property_ configs _: list\[[BacktestRunConfig](/docs/latest/api_reference/config#nautilus_trader.backtest.config.BacktestRunConfig)\]_

Return the loaded backtest run configs for the node.

*   **Return type:** list\[[BacktestRunConfig](/docs/latest/api_reference/config#nautilus_trader.backtest.config.BacktestRunConfig)\]

#### get\_log\_guard() → LogGuard | [LogGuard](/docs/latest/api_reference/common#nautilus_trader.common.component.LogGuard) | None

Return the global logging subsystems log guard.

May return `None` if no internal engines are initialized yet.

*   **Return type:** nautilus\_pyo3.LogGuard | [LogGuard](/docs/latest/api_reference/common#nautilus_trader.common.component.LogGuard) | None

#### get\_engine(run\_config\_id: str) → [BacktestEngine](#nautilus_trader.backtest.engine.BacktestEngine) | None

Return the backtest engine associated with the given run config ID (if found).

*   **Parameters:** **run\_config\_id** (_str_) – The run configuration ID for the created engine.
*   **Return type:** BacktestEngine or `None`

#### get\_engines() → list\[[BacktestEngine](#nautilus_trader.backtest.engine.BacktestEngine)\]

Return all backtest engines created by the node.

*   **Return type:** list\[[BacktestEngine](#nautilus_trader.backtest.engine.BacktestEngine)\]

#### dispose()

#### add\_data\_client\_factory(name: str, factory: type\[LiveDataClientFactory\]) → None

Add the given data client factory to the node.

*   **Parameters:**
    *   **name** (_str_) – The name of the client factory.
    *   **factory** (_type_ \*\[\*_LiveDataClientFactory_ _\]_) – The factory class to add.
*   **Raises:**
    *   **ValueError** – If name is not a valid string.
    *   **KeyError** – If name has already been added.

#### build() → None

Can be optionally run before a backtest to build backtest engines for all configured backtest runs.

This can be useful to subscribe to a topic before running a backtest to collect any type of information.

#### setup\_download\_engine(catalog\_config: [DataCatalogConfig](/docs/latest/api_reference/config#nautilus_trader.persistence.config.DataCatalogConfig), data\_clients: dict\[str, type\[[LiveDataClientConfig](/docs/latest/api_reference/config#nautilus_trader.live.config.LiveDataClientConfig)\]\]) → None

Set up a backtest engine for downloading data.

Creates a dedicated backtest engine with an actor for data downloading purposes.

*   **Parameters:**
    *   **catalog\_config** ([_DataCatalogConfig_](/docs/latest/api_reference/config#nautilus_trader.persistence.config.DataCatalogConfig)) – The configuration for the data catalog.
    *   **data\_clients** (_dict_ \*\[\*_str_ _,_ [_LiveDataClientConfig_](/docs/latest/api_reference/config#nautilus_trader.live.config.LiveDataClientConfig) _\]_) – The data client configurations.

#### download\_data(request\_function: str, \*\*kwargs) → None

Download data using the specified request function.

*   **Parameters:**
    *   **request\_function** (_str_) – The name of the request function to use. Must be one of: “request\_instrument”, “request\_data”, “request\_bars”, “request\_quote\_ticks”, or “request\_trade\_ticks”.
    *   **\*\*kwargs** – Additional keyword arguments to pass to the request function.

#### run() → list\[[BacktestResult](#nautilus_trader.backtest.results.BacktestResult)\]

Run the backtest node which will synchronously execute the list of loaded backtest run configs.

*   **Returns:** The results of the backtest runs.
*   **Return type:** list\[[BacktestResult](#nautilus_trader.backtest.results.BacktestResult)\]

### _classmethod_ load\_data\_config(config: [BacktestDataConfig](/docs/latest/api_reference/config#nautilus_trader.backtest.config.BacktestDataConfig), start: str | int | None = None, end: str | int | None = None) → CatalogDataResult

### _classmethod_ load\_catalog(config: [BacktestDataConfig](/docs/latest/api_reference/config#nautilus_trader.backtest.config.BacktestDataConfig)) → [ParquetDataCatalog](/docs/latest/api_reference/persistence#nautilus_trader.persistence.catalog.parquet.ParquetDataCatalog)

#### log\_backtest\_exception(e: Exception, config: [BacktestRunConfig](/docs/latest/api_reference/config#nautilus_trader.backtest.config.BacktestRunConfig)) → None

### get\_instrument\_ids(config: [BacktestDataConfig](/docs/latest/api_reference/config#nautilus_trader.backtest.config.BacktestDataConfig)) → list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

### get\_oms\_type(config: [BacktestVenueConfig](/docs/latest/api_reference/config#nautilus_trader.backtest.config.BacktestVenueConfig)) → OmsType

### get\_account\_type(config: [BacktestVenueConfig](/docs/latest/api_reference/config#nautilus_trader.backtest.config.BacktestVenueConfig)) → AccountType

### get\_book\_type(config: [BacktestVenueConfig](/docs/latest/api_reference/config#nautilus_trader.backtest.config.BacktestVenueConfig)) → BookType | None

### get\_starting\_balances(config: [BacktestVenueConfig](/docs/latest/api_reference/config#nautilus_trader.backtest.config.BacktestVenueConfig)) → list\[[Money](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Money)\]

### get\_base\_currency(config: [BacktestVenueConfig](/docs/latest/api_reference/config#nautilus_trader.backtest.config.BacktestVenueConfig)) → [Currency](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Currency) | None

### get\_leverages(config: [BacktestVenueConfig](/docs/latest/api_reference/config#nautilus_trader.backtest.config.BacktestVenueConfig)) → dict\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), Decimal\]

### get\_price\_protection\_points(config: [BacktestVenueConfig](/docs/latest/api_reference/config#nautilus_trader.backtest.config.BacktestVenueConfig)) → int | None

### get\_fill\_model(config: [BacktestVenueConfig](/docs/latest/api_reference/config#nautilus_trader.backtest.config.BacktestVenueConfig)) → [FillModel](#nautilus_trader.backtest.models.FillModel) | None

Create a FillModel from an ImportableFillModelConfig.

### get\_latency\_model(config: [BacktestVenueConfig](/docs/latest/api_reference/config#nautilus_trader.backtest.config.BacktestVenueConfig)) → [LatencyModel](#nautilus_trader.backtest.models.LatencyModel) | None

Create a LatencyModel from an ImportableLatencyModelConfig.

### get\_fee\_model(config: [BacktestVenueConfig](/docs/latest/api_reference/config#nautilus_trader.backtest.config.BacktestVenueConfig)) → [FeeModel](#nautilus_trader.backtest.models.FeeModel) | None

Create a FeeModel from an ImportableFeeModelConfig.

### get\_margin\_model(config: [BacktestVenueConfig](/docs/latest/api_reference/config#nautilus_trader.backtest.config.BacktestVenueConfig))

Create a MarginModel from the venue configuration.

## Class: BacktestResult

Bases: `object`

Represents the results of a single complete backtest run.

#### trader\_id _: str_

#### machine\_id _: str_

#### run\_config\_id _: str | None_

#### instance\_id _: str_

#### run\_id _: str_

#### run\_started _: int | None_

#### run\_finished _: int | None_

#### backtest\_start _: int | None_

#### backtest\_end _: int | None_

#### elapsed\_time _: float_

#### iterations _: int_

#### total\_events _: int_

#### total\_orders _: int_

#### total\_positions _: int_

#### stats\_pnls _: dict\[str, dict\[str, float\]\]_

#### stats\_returns _: dict\[str, float\]_

### ensure\_plotting(func)

Decorate a function that require a plotting library.

Ensures library is installed and providers a better error about how to install if not found.

---

