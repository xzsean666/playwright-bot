

# Live

The live subpackage groups all engine and client implementations for live trading.

Generally a common event loop is passed into each live engine to support the overarching design of a single efficient event loop, by default [uvloop](https://github.com/MagicStack/uvloop).

The LiveDataClient class is responsible for interfacing with a particular API which may be presented directly by a venue, or through a broker intermediary.

It could also be possible to write clients for specialized data providers.

## Class: LiveDataClient

Bases: [`DataClient`](/docs/latest/api_reference/data#nautilus_trader.data.client.DataClient)

The base class for all live data clients.

*   **Parameters:**
    *   **loop** (_asyncio.AbstractEventLoop_) – The event loop for the client.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)) – The client ID.
    *   **venue** (Venue or `None`) – The client venue. If multi-venue then can be `None`.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the client.
    *   **cache** ([_Cache_](/docs/latest/api_reference/cache#nautilus_trader.cache.Cache)) – The cache for the client.
    *   **clock** ([_LiveClock_](/docs/latest/api_reference/common#nautilus_trader.common.component.LiveClock)) – The clock for the client.
    *   **config** ([_NautilusConfig_](/docs/latest/api_reference/config#nautilus_trader.common.config.NautilusConfig) _,_ _optional_) – The configuration for the instance.

#### WARNING

This class should not be used directly, but through a concrete subclass.

### _async_ run\_after\_delay(delay: float, coro: Coroutine) → None

Run the given coroutine after a delay.

*   **Parameters:**
    *   **delay** (_float_) – The delay (seconds) before running the coroutine.
    *   **coro** (_Coroutine_) – The coroutine to run after the initial delay.

#### create\_task(coro: ~collections.abc.Coroutine, log\_msg: str | None = None, actions: ~collections.abc.Callable | None = None, success\_msg: str | None = None, success\_color: ~nautilus\_trader.core.rust.common.LogColor = <LogColor.NORMAL: 0>) → Task

Run the given coroutine with error handling and optional callback actions when done.

*   **Parameters:**
    *   **coro** (_Coroutine_) – The coroutine to run.
    *   **log\_msg** (_str_ _,_ _optional_) – The log message for the task.
    *   **actions** (_Callable_ _,_ _optional_) – The actions callback to run when the coroutine is done.
    *   **success\_msg** (_str_ _,_ _optional_) – The log message to write on actions success.
    *   **success\_color** (LogColor, default `NORMAL`) – The log message color for actions success.
*   **Return type:** asyncio.Task

#### connect() → None

Connect the client.

#### disconnect() → None

Disconnect the client.

#### subscribe(self, SubscribeData command) → void

Subscribe to data for the given data type.

*   **Parameters:** **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type for the subscription.

#### unsubscribe(self, UnsubscribeData command) → void

Unsubscribe from data for the given data type.

*   **Parameters:** **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type for the subscription.

#### request(self, RequestData request) → void

Request data for the given data type.

*   **Parameters:** **request** ([_RequestData_](/docs/latest/api_reference/data#nautilus_trader.data.messages.RequestData)) – The message for the data request.

### _async_ cancel\_pending\_tasks(timeout\_secs: float = 5.0) → None

Cancel all pending tasks and await their cancellation.

*   **Parameters:** **timeout\_secs** (_float_ _,_ _default 5.0_) – The timeout in seconds to wait for tasks to cancel.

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

#### subscribed\_custom\_data(self) → list

Return the custom data types subscribed to.

*   **Return type:** list\[[DataType](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)\]

#### trader\_id

The trader ID associated with the component.

*   **Returns:** TraderId

#### type

The components type.

*   **Returns:** type

#### venue

The clients venue ID (if applicable).

*   **Returns:** Venue or `None`

## Class: LiveMarketDataClient

Bases: [`MarketDataClient`](/docs/latest/api_reference/data#nautilus_trader.data.client.MarketDataClient)

The base class for all live data clients.

*   **Parameters:**
    *   **loop** (_asyncio.AbstractEventLoop_) – The event loop for the client.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)) – The client ID.
    *   **venue** (Venue or `None`) – The client venue. If multi-venue then can be `None`.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the client.
    *   **cache** ([_Cache_](/docs/latest/api_reference/cache#nautilus_trader.cache.Cache)) – The cache for the client.
    *   **clock** ([_LiveClock_](/docs/latest/api_reference/common#nautilus_trader.common.component.LiveClock)) – The clock for the client.
    *   **instrument\_provider** ([_InstrumentProvider_](/docs/latest/api_reference/common#nautilus_trader.common.providers.InstrumentProvider)) – The instrument provider for the client.
    *   **config** ([_NautilusConfig_](/docs/latest/api_reference/config#nautilus_trader.common.config.NautilusConfig) _,_ _optional_) – The configuration for the instance.

#### WARNING

This class should not be used directly, but through a concrete subclass.

### _async_ run\_after\_delay(delay: float, coro: Coroutine) → None

Run the given coroutine after a delay.

*   **Parameters:**
    *   **delay** (_float_) – The delay (seconds) before running the coroutine.
    *   **coro** (_Coroutine_) – The coroutine to run after the initial delay.

#### create\_task(coro: ~collections.abc.Coroutine, log\_msg: str | None = None, actions: ~collections.abc.Callable | None = None, success\_msg: str | None = None, success\_color: ~nautilus\_trader.core.rust.common.LogColor = <LogColor.NORMAL: 0>) → Task | None

Run the given coroutine with error handling and optional callback actions when done.

*   **Parameters:**
    *   **coro** (_Coroutine_) – The coroutine to run.
    *   **log\_msg** (_str_ _,_ _optional_) – The log message for the task.
    *   **actions** (_Callable_ _,_ _optional_) – The actions callback to run when the coroutine is done.
    *   **success\_msg** (_str_ _,_ _optional_) – The log message to write on actions success.
    *   **success\_color** (LogColor, default `NORMAL`) – The log message color for actions success.
*   **Return type:** asyncio.Task

#### connect() → None

Connect the client.

#### disconnect() → None

Disconnect the client.

#### subscribe(self, SubscribeData command) → void

Subscribe to data for the given data type.

*   **Parameters:**
    *   **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type for the subscription.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_instruments(self, SubscribeInstruments command) → void

Subscribe to all Instrument data.

*   **Parameters:** **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_instrument(self, SubscribeInstrument command) → void

Subscribe to the Instrument with the given instrument ID.

*   **Parameters:** **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_order\_book\_deltas(self, SubscribeOrderBook command) → void

Subscribe to OrderBookDeltas data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to subscribe to.
    *   **book\_type** (BookType {`L1_MBP`, `L2_MBP`, `L3_MBO`}) – The order book type.
    *   **depth** (_int_ _,_ _optional_ _,_ _default None_) – The maximum depth for the subscription.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_order\_book\_snapshots(self, SubscribeOrderBook command) → void

Subscribe to OrderBook snapshots data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to subscribe to.
    *   **book\_type** (BookType {`L1_MBP`, `L2_MBP`, `L3_MBO`}) – The order book level.
    *   **depth** (_int_ _,_ _optional_) – The maximum depth for the order book. A depth of 0 is maximum depth.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_quote\_ticks(self, SubscribeQuoteTicks command) → void

Subscribe to QuoteTick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to subscribe to.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_trade\_ticks(self, SubscribeTradeTicks command) → void

Subscribe to TradeTick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to subscribe to.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_mark\_prices(self, SubscribeMarkPrices command) → void

Subscribe to MarkPriceUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_index\_prices(self, SubscribeIndexPrices command) → void

Subscribe to IndexPriceUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_funding\_rates(self, SubscribeFundingRates command) → void

Subscribe to FundingRateUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_bars(self, SubscribeBars command) → void

Subscribe to Bar data for the given bar type.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type to subscribe to.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_instrument\_status(self, SubscribeInstrumentStatus command) → void

Subscribe to InstrumentStatus data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to subscribe to.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### subscribe\_instrument\_close(self, SubscribeInstrumentClose command) → void

Subscribe to InstrumentClose updates for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to subscribe to.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe(self, UnsubscribeData command) → void

Unsubscribe from data for the given data type.

*   **Parameters:**
    *   **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type for the subscription.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_instruments(self, UnsubscribeInstruments command) → void

Unsubscribe from all Instrument data.

*   **Parameters:** **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_instrument(self, UnsubscribeInstrument command) → void

Unsubscribe from Instrument data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_order\_book\_deltas(self, UnsubscribeOrderBook command) → void

Unsubscribe from OrderBookDeltas data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to unsubscribe from.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_order\_book\_snapshots(self, UnsubscribeOrderBook command) → void

Unsubscribe from OrderBook snapshots data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to unsubscribe from.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_quote\_ticks(self, UnsubscribeQuoteTicks command) → void

Unsubscribe from QuoteTick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to unsubscribe from.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_trade\_ticks(self, UnsubscribeTradeTicks command) → void

Unsubscribe from TradeTick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to unsubscribe from.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_mark\_prices(self, UnsubscribeMarkPrices command) → void

Unsubscribe from MarkPriceUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_index\_prices(self, UnsubscribeIndexPrices command) → void

Unsubscribe from IndexPriceUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_funding\_rates(self, UnsubscribeFundingRates command) → void

Unsubscribe from FundingRateUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_bars(self, UnsubscribeBars command) → void

Unsubscribe from Bar data for the given bar type.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type to unsubscribe from.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_instrument\_status(self, UnsubscribeInstrumentStatus command) → void

Unsubscribe from InstrumentStatus data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument status updates to unsubscribe from.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### unsubscribe\_instrument\_close(self, UnsubscribeInstrumentClose command) → void

Unsubscribe from InstrumentClose data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to unsubscribe from.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### request(self, RequestData request) → void

Request data for the given data type.

*   **Parameters:** **request** ([_RequestData_](/docs/latest/api_reference/data#nautilus_trader.data.messages.RequestData)) – The message for the data request.

#### request\_instrument(self, RequestInstrument request) → void

Request Instrument data for the given instrument ID.

*   **Parameters:** **request** ([_RequestInstrument_](/docs/latest/api_reference/data#nautilus_trader.data.messages.RequestInstrument)) – The message for the data request.

#### request\_instruments(self, RequestInstruments request) → void

Request all Instrument data for the given venue.

*   **Parameters:** **request** ([_RequestInstruments_](/docs/latest/api_reference/data#nautilus_trader.data.messages.RequestInstruments)) – The message for the data request.

#### request\_quote\_ticks(self, RequestQuoteTicks request) → void

Request historical QuoteTick data.

*   **Parameters:** **request** ([_RequestQuoteTicks_](/docs/latest/api_reference/data#nautilus_trader.data.messages.RequestQuoteTicks)) – The message for the data request.

#### request\_trade\_ticks(self, RequestTradeTicks request) → void

Request historical TradeTick data.

*   **Parameters:** **request** ([_RequestTradeTicks_](/docs/latest/api_reference/data#nautilus_trader.data.messages.RequestTradeTicks)) – The message for the data request.

#### request\_bars(self, RequestBars request) → void

Request historical Bar data. To load historical data from a catalog, you can pass a list\[DataCatalogConfig\] to the TradingNodeConfig or the BacktestEngineConfig.

*   **Parameters:** **request** ([_RequestBars_](/docs/latest/api_reference/data#nautilus_trader.data.messages.RequestBars)) – The message for the data request.

#### request\_order\_book\_snapshot(self, RequestOrderBookSnapshot request) → void

Request order book snapshot data.

*   **Parameters:** **request** ([_RequestOrderBookSnapshot_](/docs/latest/api_reference/data#nautilus_trader.data.messages.RequestOrderBookSnapshot)) – The message for the data request.

#### request\_order\_book\_depth(request: [RequestOrderBookDepth](/docs/latest/api_reference/data#nautilus_trader.data.messages.RequestOrderBookDepth)) → None

### _async_ cancel\_pending\_tasks(timeout\_secs: float = 5.0) → None

Cancel all pending tasks and await their cancellation.

*   **Parameters:** **timeout\_secs** (_float_ _,_ _default 5.0_) – The timeout in seconds to wait for tasks to cancel.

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

#### subscribe\_order\_book\_depth(self, SubscribeOrderBook command) → void

Subscribe to OrderBookDepth10 data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to subscribe to.
    *   **depth** (_int_ _,_ _optional_) – The maximum depth for the order book (defaults to 10).
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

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

#### unsubscribe\_order\_book\_depth(self, UnsubscribeOrderBook command) → void

Unsubscribe from OrderBookDepth10 data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to unsubscribe from.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional params for the subscription.

#### venue

The clients venue ID (if applicable).

*   **Returns:** Venue or `None`

## Class: LiveDataEngine

Bases: [`DataEngine`](/docs/latest/api_reference/data#nautilus_trader.data.engine.DataEngine)

Provides a high-performance asynchronous live data engine.

*   **Parameters:**
    *   **loop** (_asyncio.AbstractEventLoop_) – The event loop for the engine.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the engine.
    *   **cache** ([_Cache_](/docs/latest/api_reference/cache#nautilus_trader.cache.Cache)) – The cache for the engine.
    *   **clock** ([_LiveClock_](/docs/latest/api_reference/common#nautilus_trader.common.component.LiveClock)) – The clock for the engine.
    *   **config** ([_LiveDataEngineConfig_](/docs/latest/api_reference/config#nautilus_trader.live.config.LiveDataEngineConfig) _,_ _optional_) – The configuration for the instance.
*   **Raises:** **TypeError** – If config is not of type LiveDataEngineConfig.

#### connect() → None

Connect the engine by calling connect on all registered clients.

#### disconnect() → None

Disconnect the engine by calling disconnect on all registered clients.

#### get\_cmd\_queue\_task() → Task | None

Return the internal command queue task for the engine.

*   **Return type:** asyncio.Task or `None`

#### get\_req\_queue\_task() → Task | None

Return the internal request queue task for the engine.

*   **Return type:** asyncio.Task or `None`

#### get\_res\_queue\_task() → Task | None

Return the internal response queue task for the engine.

*   **Return type:** asyncio.Task or `None`

#### get\_data\_queue\_task() → Task | None

Return the internal data queue task for the engine.

*   **Return type:** asyncio.Task or `None`

#### cmd\_qsize() → int

Return the number of DataCommand objects buffered on the internal queue.

*   **Return type:** int

#### req\_qsize() → int

Return the number of RequestData objects buffered on the internal queue.

*   **Return type:** int

#### res\_qsize() → int

Return the number of DataResponse objects buffered on the internal queue.

*   **Return type:** int

#### data\_qsize() → int

Return the number of Data objects buffered on the internal queue.

*   **Return type:** int

#### kill() → None

Kill the engine by abruptly canceling the queue tasks and calling stop.

#### execute(command: [DataCommand](/docs/latest/api_reference/data#nautilus_trader.data.messages.DataCommand)) → None

Execute the given data command.

If the internal queue is at or near capacity, it logs a warning (throttled) and schedules an asynchronous put() operation. This ensures all messages are eventually enqueued and processed without blocking the caller when the queue is full.

*   **Parameters:** **command** ([_DataCommand_](/docs/latest/api_reference/data#nautilus_trader.data.messages.DataCommand)) – The command to execute.

#### request(request: [RequestData](/docs/latest/api_reference/data#nautilus_trader.data.messages.RequestData)) → None

Handle the given request.

If the internal queue is at or near capacity, it logs a warning (throttled) and schedules an asynchronous put() operation. This ensures all messages are eventually enqueued and processed without blocking the caller when the queue is full.

*   **Parameters:** **request** ([_RequestData_](/docs/latest/api_reference/data#nautilus_trader.data.messages.RequestData)) – The request to handle.

#### response(response: [DataResponse](/docs/latest/api_reference/data#nautilus_trader.data.messages.DataResponse)) → None

Handle the given response.

If the internal queue is at or near capacity, it logs a warning (throttled) and schedules an asynchronous put() operation. This ensures all messages are eventually enqueued and processed without blocking the caller when the queue is full.

*   **Parameters:** **response** ([_DataResponse_](/docs/latest/api_reference/data#nautilus_trader.data.messages.DataResponse)) – The response to handle.

#### process(data: [Data](/docs/latest/api_reference/core#nautilus_trader.core.Data)) → None

Process the given data message.

If the internal queue is at or near capacity, it logs a warning (throttled) and schedules an asynchronous put() operation. This ensures all messages are eventually enqueued and processed without blocking the caller when the queue is full.

*   **Parameters:** **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The data to process.

#### WARNING

This method is not thread-safe and should only be called from the same thread the event loop is running on. Calling it from a different thread may lead to unexpected behavior.

#### check\_connected(self) → bool

Check all of the engines clients are connected.

*   **Returns:** True if all clients connected, else False.
*   **Return type:** bool

#### check\_disconnected(self) → bool

Check all of the engines clients are disconnected.

*   **Returns:** True if all clients disconnected, else False.
*   **Return type:** bool

#### command\_count

The total count of data commands received by the engine.

*   **Returns:** int

#### data\_count

The total count of data stream objects received by the engine.

*   **Returns:** int

#### debug

If debug mode is active (will provide extra debug logging).

*   **Returns:** bool

#### default\_client

ClientId | None

Return the default data client registered with the engine.

*   **Return type:** ClientId or `None`
*   **Type:** DataEngine.default\_client

#### degrade(self) → void

Degrade the component.

While executing on\_degrade() any exception will be logged and reraised, then the component will remain in a `DEGRADING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### deregister\_client(self, DataClient client) → void

Deregister the given data client from the data engine.

*   **Parameters:** **client** ([_DataClient_](/docs/latest/api_reference/data#nautilus_trader.data.client.DataClient)) – The data client to deregister.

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

#### get\_external\_client\_ids(self) → set

Returns the configured external client order IDs.

*   **Return type:** set\[[ClientId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)\]

#### id

The components ID.

*   **Returns:** ComponentId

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

#### process\_historical(self, Data data) → void

Process historical data.

*   **Parameters:** **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The historical data to process.

#### register\_catalog(self, catalog: ParquetDataCatalog, str name: str = 'catalog\_0') → None

Register the given data catalog with the engine.

*   **Parameters:**
    *   **catalog** ([_ParquetDataCatalog_](/docs/latest/api_reference/persistence#nautilus_trader.persistence.catalog.parquet.ParquetDataCatalog)) – The data catalog to register.
    *   **name** (_str_ _,_ _default 'catalog\_0'_) – The name of the catalog to register.

#### register\_client(self, DataClient client) → void

Register the given data client with the data engine.

*   **Parameters:** **client** ([_DataClient_](/docs/latest/api_reference/data#nautilus_trader.data.client.DataClient)) – The client to register.
*   **Raises:** **ValueError** – If client is already registered.

#### register\_default\_client(self, DataClient client) → void

Register the given client as the default routing client (when a specific venue routing cannot be found).

Any existing default routing client will be overwritten.

*   **Parameters:** **client** ([_DataClient_](/docs/latest/api_reference/data#nautilus_trader.data.client.DataClient)) – The client to register.

#### register\_venue\_routing(self, DataClient client, Venue venue) → void

Register the given client to route messages to the given venue.

Any existing client in the routing map for the given venue will be overwritten.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue to route messages to.
    *   **client** ([_DataClient_](/docs/latest/api_reference/data#nautilus_trader.data.client.DataClient)) – The client for the venue routing.

#### registered\_clients

list\[ClientId\]

Return the execution clients registered with the engine.

*   **Return type:** list\[[ClientId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)\]
*   **Type:** DataEngine.registered\_clients

#### request\_count

The total count of data requests received by the engine.

*   **Returns:** int

#### reset(self) → void

Reset the component.

All stateful fields are reset to their initial value.

While executing on\_reset() any exception will be logged and reraised, then the component will remain in a `RESETTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### response\_count

The total count of data responses received by the engine.

*   **Returns:** int

#### resume(self) → void

Resume the component.

While executing on\_resume() any exception will be logged and reraised, then the component will remain in a `RESUMING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### routing\_map

dict\[Venue, DataClient\]

Return the default data client registered with the engine.

*   **Return type:** ClientId or `None`
*   **Type:** DataEngine.routing\_map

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

#### stop\_clients(self) → void

Stop the registered clients.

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

Return the close price instruments subscribed to.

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

#### subscribed\_synthetic\_quotes(self) → list

Return the synthetic instrument quotes subscribed to.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### subscribed\_synthetic\_trades(self) → list

Return the synthetic instrument trades subscribed to.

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

The LiveExecutionClient class is responsible for interfacing with a particular API which may be presented directly by a venue, or through a broker intermediary.

## Class: LiveExecutionClient

Bases: [`ExecutionClient`](/docs/latest/api_reference/execution#nautilus_trader.execution.client.ExecutionClient)

The base class for all live execution clients.

*   **Parameters:**
    *   **loop** (_asyncio.AbstractEventLoop_) – The event loop for the client.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)) – The client ID.
    *   **venue** (Venue or `None`) – The client venue. If multi-venue then can be `None`.
    *   **instrument\_provider** ([_InstrumentProvider_](/docs/latest/api_reference/common#nautilus_trader.common.providers.InstrumentProvider)) – The instrument provider for the client.
    *   **account\_type** (_AccountType_) – The account type for the client.
    *   **base\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – The account base currency for the client. Use `None` for multi-currency accounts.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the client.
    *   **cache** ([_Cache_](/docs/latest/api_reference/cache#nautilus_trader.cache.Cache)) – The cache for the client.
    *   **clock** ([_LiveClock_](/docs/latest/api_reference/common#nautilus_trader.common.component.LiveClock)) – The clock for the client.
    *   **config** ([_NautilusConfig_](/docs/latest/api_reference/config#nautilus_trader.common.config.NautilusConfig) _,_ _optional_) – The configuration for the instance.
*   **Raises:** **ValueError** – If oms\_type is `UNSPECIFIED` (must be specified).

#### WARNING

This class should not be used directly, but through a concrete subclass.

### _async_ run\_after\_delay(delay: float, coro: Coroutine) → None

Run the given coroutine after a delay.

*   **Parameters:**
    *   **delay** (_float_) – The delay (seconds) before running the coroutine.
    *   **coro** (_Coroutine_) – The coroutine to run after the initial delay.

#### create\_task(coro: ~collections.abc.Coroutine, log\_msg: str | None = None, actions: ~collections.abc.Callable | None = None, success\_msg: str | None = None, success\_color: ~nautilus\_trader.core.rust.common.LogColor = <LogColor.NORMAL: 0>) → Task

Run the given coroutine with error handling and optional callback actions when done.

*   **Parameters:**
    *   **coro** (_Coroutine_) – The coroutine to run.
    *   **log\_msg** (_str_ _,_ _optional_) – The log message for the task.
    *   **actions** (_Callable_ _,_ _optional_) – The actions callback to run when the coroutine is done.
    *   **success\_msg** (_str_ _,_ _optional_) – The log message to write on actions success.
    *   **success\_color** (str, default `NORMAL`) – The log message color for actions success.
*   **Return type:** asyncio.Task

#### connect() → None

Connect the client.

#### disconnect() → None

Disconnect the client.

### _async_ cancel\_pending\_tasks(timeout\_secs: float = 5.0) → None

Cancel all pending tasks and await their cancellation.

*   **Parameters:** **timeout\_secs** (_float_ _,_ _default 5.0_) – The timeout in seconds to wait for tasks to cancel.

#### submit\_order(self, SubmitOrder command) → void

Submit the order contained in the given command for execution.

*   **Parameters:** **command** ([_SubmitOrder_](/docs/latest/api_reference/execution#nautilus_trader.execution.messages.SubmitOrder)) – The command to execute.

#### submit\_order\_list(self, SubmitOrderList command) → void

Submit the order list contained in the given command for execution.

*   **Parameters:** **command** ([_SubmitOrderList_](/docs/latest/api_reference/execution#nautilus_trader.execution.messages.SubmitOrderList)) – The command to execute.

#### modify\_order(self, ModifyOrder command) → void

Modify the order with parameters contained in the command.

*   **Parameters:** **command** ([_ModifyOrder_](/docs/latest/api_reference/execution#nautilus_trader.execution.messages.ModifyOrder)) – The command to execute.

#### cancel\_order(self, CancelOrder command) → void

Cancel the order with the client order ID contained in the given command.

*   **Parameters:** **command** ([_CancelOrder_](/docs/latest/api_reference/execution#nautilus_trader.execution.messages.CancelOrder)) – The command to execute.

#### cancel\_all\_orders(self, CancelAllOrders command) → void

Cancel all orders for the instrument ID contained in the given command.

*   **Parameters:** **command** ([_CancelAllOrders_](/docs/latest/api_reference/execution#nautilus_trader.execution.messages.CancelAllOrders)) – The command to execute.

#### batch\_cancel\_orders(self, BatchCancelOrders command) → void

Batch cancel orders for the instrument ID contained in the given command.

*   **Parameters:** **command** ([_BatchCancelOrders_](/docs/latest/api_reference/execution#nautilus_trader.execution.messages.BatchCancelOrders)) – The command to execute.

#### query\_account(self, QueryAccount command) → void

Query the account specified by the command which will generate an AccountState event.

*   **Parameters:** **command** ([_QueryAccount_](/docs/latest/api_reference/execution#nautilus_trader.execution.messages.QueryAccount)) – The command to execute.

#### query\_order(self, QueryOrder command) → void

Initiate a reconciliation for the queried order which will generate an OrderStatusReport.

*   **Parameters:** **command** ([_QueryOrder_](/docs/latest/api_reference/execution#nautilus_trader.execution.messages.QueryOrder)) – The command to execute.

### _async_ generate\_order\_status\_report(command: [GenerateOrderStatusReport](/docs/latest/api_reference/execution#nautilus_trader.execution.messages.GenerateOrderStatusReport)) → [OrderStatusReport](/docs/latest/api_reference/execution#nautilus_trader.execution.reports.OrderStatusReport) | None

Generate an OrderStatusReport for the given order identifier parameter(s).

If the order is not found, or an error occurs, then logs and returns `None`.

*   **Parameters:** **command** ([_GenerateOrderStatusReport_](/docs/latest/api_reference/execution#nautilus_trader.execution.messages.GenerateOrderStatusReport)) – The command to generate the report.
*   **Return type:** OrderStatusReport or `None`
*   **Raises:** **ValueError** – If both the client\_order\_id and venue\_order\_id are `None`.

### _async_ generate\_order\_status\_reports(command: [GenerateOrderStatusReports](/docs/latest/api_reference/execution#nautilus_trader.execution.messages.GenerateOrderStatusReports)) → list\[[OrderStatusReport](/docs/latest/api_reference/execution#nautilus_trader.execution.reports.OrderStatusReport)\]

Generate a list of

```
`
```

OrderStatusReport\`s with optional query filters.

The returned list may be empty if no orders match the given parameters.

*   **Parameters:** **command** ([_GenerateOrderStatusReports_](/docs/latest/api_reference/execution#nautilus_trader.execution.messages.GenerateOrderStatusReports)) – The command for generating the reports.
*   **Return type:** list\[[OrderStatusReport](/docs/latest/api_reference/execution#nautilus_trader.execution.reports.OrderStatusReport)\]

### _async_ generate\_fill\_reports(command: [GenerateFillReports](/docs/latest/api_reference/execution#nautilus_trader.execution.messages.GenerateFillReports)) → list\[[FillReport](/docs/latest/api_reference/execution#nautilus_trader.execution.reports.FillReport)\]

Generate a list of

```
`
```

FillReport\`s with optional query filters.

The returned list may be empty if no trades match the given parameters.

*   **Parameters:** **command** ([_GenerateFillReports_](/docs/latest/api_reference/execution#nautilus_trader.execution.messages.GenerateFillReports)) – The command for generating the reports.
*   **Return type:** list\[[FillReport](/docs/latest/api_reference/execution#nautilus_trader.execution.reports.FillReport)\]

### _async_ generate\_position\_status\_reports(command: [GeneratePositionStatusReports](/docs/latest/api_reference/execution#nautilus_trader.execution.messages.GeneratePositionStatusReports)) → list\[[PositionStatusReport](/docs/latest/api_reference/execution#nautilus_trader.execution.reports.PositionStatusReport)\]

Generate a list of

```
`
```

PositionStatusReport\`s with optional query filters.

The returned list may be empty if no positions match the given parameters.

*   **Parameters:** **command** ([_GeneratePositionStatusReports_](/docs/latest/api_reference/execution#nautilus_trader.execution.messages.GeneratePositionStatusReports)) – The command for generating the position status reports.
*   **Return type:** list\[[PositionStatusReport](/docs/latest/api_reference/execution#nautilus_trader.execution.reports.PositionStatusReport)\]

### _async_ generate\_mass\_status(lookback\_mins: int | None = None) → [ExecutionMassStatus](/docs/latest/api_reference/execution#nautilus_trader.execution.reports.ExecutionMassStatus) | None

Generate an ExecutionMassStatus report.

*   **Parameters:** **lookback\_mins** (_int_ _,_ _optional_) – The maximum lookback for querying closed orders, trades and positions.
*   **Return type:** ExecutionMassStatus or `None`

#### account\_id

The clients account ID.

*   **Returns:** AccountId or `None`

#### account\_type

The clients account type.

*   **Returns:** AccountType

#### base\_currency

The clients account base currency (None for multi-currency accounts).

*   **Returns:** Currency or `None`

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

#### oms\_type

The venues order management system type.

*   **Returns:** OmsType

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

#### trader\_id

The trader ID associated with the component.

*   **Returns:** TraderId

#### type

The components type.

*   **Returns:** type

#### venue

The clients venue ID (if not a routing client).

*   **Returns:** Venue or `None`

## Class: LiveExecutionEngine

Bases: [`ExecutionEngine`](/docs/latest/api_reference/execution#nautilus_trader.execution.engine.ExecutionEngine)

Provides a high-performance asynchronous live execution engine.

*   **Parameters:**
    *   **loop** (_asyncio.AbstractEventLoop_) – The event loop for the engine.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the engine.
    *   **cache** ([_Cache_](/docs/latest/api_reference/cache#nautilus_trader.cache.Cache)) – The cache for the engine.
    *   **clock** ([_LiveClock_](/docs/latest/api_reference/common#nautilus_trader.common.component.LiveClock)) – The clock for the engine.
    *   **config** ([_LiveExecEngineConfig_](/docs/latest/api_reference/config#nautilus_trader.live.config.LiveExecEngineConfig) _,_ _optional_) – The configuration for the instance.
*   **Raises:** **TypeError** – If config is not of type LiveExecEngineConfig.

### _property_ reconciliation _: bool_

Return whether the reconciliation process will be run on start.

*   **Return type:** bool

#### connect() → None

Connect the engine by calling connect on all registered clients.

#### disconnect() → None

Disconnect the engine by calling disconnect on all registered clients.

#### get\_cmd\_queue\_task() → Task | None

Return the internal command queue task for the engine.

*   **Return type:** asyncio.Task or `None`

#### get\_evt\_queue\_task() → Task | None

Return the internal event queue task for the engine.

*   **Return type:** asyncio.Task or `None`

#### get\_own\_books\_audit\_task() → Task | None

Return the own books audit task for the engine.

*   **Return type:** asyncio.Task or `None`

#### get\_reconciliation\_task() → Task | None

Return the continuous reconciliation task for the engine.

*   **Return type:** asyncio.Task or `None`

#### cmd\_qsize() → int

Return the number of Command messages buffered on the internal queue.

*   **Return type:** int

#### evt\_qsize() → int

Return the number of Event messages buffered on the internal queue.

*   **Return type:** int

#### kill() → None

Kill the engine by abruptly canceling the queue task and calling stop.

#### execute(command: [Command](/docs/latest/api_reference/core#nautilus_trader.core.message.Command)) → None

Execute the given command.

If the internal queue is already full then will log a warning and block until queue size reduces.

*   **Parameters:** **command** ([_Command_](/docs/latest/api_reference/core#nautilus_trader.core.Command)) – The command to execute.

#### process(event: [OrderEvent](/docs/latest/api_reference/model/events#nautilus_trader.model.events.order.OrderEvent)) → None

Process the given event message.

If the internal queue is at or near capacity, it logs a warning (throttled) and schedules an asynchronous put() operation. This ensures all messages are eventually enqueued and processed without blocking the caller when the queue is full.

*   **Parameters:** **event** ([_OrderEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)) – The event to process.

#### generate\_execution\_mass\_status(command: [GenerateExecutionMassStatus](/docs/latest/api_reference/execution#nautilus_trader.execution.messages.GenerateExecutionMassStatus)) → None

Handle request to generate execution mass status, triggering startup reconciliation.

### _async_ reconcile\_execution\_state(timeout\_secs: float = 10.0) → bool

Reconcile execution state as main entry point for startup reconciliation, coordinating reconciliation across all execution clients.

#### reconcile\_execution\_report(report: [ExecutionReport](/docs/latest/api_reference/execution#nautilus_trader.execution.reports.ExecutionReport)) → bool

Reconcile a single execution report received at runtime, routing to appropriate reconciliation method based on report type.

#### reconcile\_execution\_mass\_status(report: [ExecutionMassStatus](/docs/latest/api_reference/execution#nautilus_trader.execution.reports.ExecutionMassStatus)) → None

Public entry point for mass status reconciliation.

#### allow\_overfills

If order fills exceeding order quantity are allowed (logs warning instead of raising).

*   **Returns:** bool

#### check\_connected(self) → bool

Check all of the engines clients are connected.

*   **Returns:** True if all clients connected, else False.
*   **Return type:** bool

#### check\_disconnected(self) → bool

Check all of the engines clients are disconnected.

*   **Returns:** True if all clients disconnected, else False.
*   **Return type:** bool

#### check\_integrity(self) → bool

Check integrity of data within the cache and clients.

*   **Returns:** True if checks pass, else False.
*   **Return type:** bool

#### check\_residuals(self) → bool

Check for any residual open state and log warnings if found.

‘Open state’ is considered to be open orders and open positions.

*   **Returns:** True if residuals exist, else False.
*   **Return type:** bool

#### command\_count

The total count of commands received by the engine.

*   **Returns:** int

#### convert\_quote\_qty\_to\_base

If quote-denominated order quantities should be converted to base units before submission.

*   **Returns:** bool

#### debug

If debug mode is active (will provide extra debug logging).

*   **Returns:** bool

#### default\_client

ClientId | None

Return the default execution client registered with the engine.

*   **Return type:** ClientId or `None`
*   **Type:** ExecutionEngine.default\_client

#### degrade(self) → void

Degrade the component.

While executing on\_degrade() any exception will be logged and reraised, then the component will remain in a `DEGRADING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### deregister\_client(self, ExecutionClient client) → void

Deregister the given execution client from the execution engine.

*   **Parameters:** **client** ([_ExecutionClient_](/docs/latest/api_reference/execution#nautilus_trader.execution.client.ExecutionClient)) – The execution client to deregister.
*   **Raises:** **ValueError** – If client is not registered with the execution engine.

#### dispose(self) → void

Dispose of the component.

While executing on\_dispose() any exception will be logged and reraised, then the component will remain in a `DISPOSING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### event\_count

The total count of events received by the engine.

*   **Returns:** int

#### fault(self) → void

Fault the component.

Calling this method multiple times has the same effect as calling it once (it is idempotent). Once called, it cannot be reversed, and no other methods should be called on this instance.

While executing on\_fault() any exception will be logged and reraised, then the component will remain in a `FAULTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### flush\_db(self) → void

Flush the execution database which permanently removes all persisted data.

#### WARNING

Permanent data loss.

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the components class.

*   **Return type:** str

#### get\_clients\_for\_orders(self, list orders) → set

Get all execution clients corresponding to the given orders.

*   **Parameters:** **orders** (_list_ _\[_[_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order) _\]_) – The orders to locate associated execution clients for.
*   **Return type:** set\[[ExecutionClient](/docs/latest/api_reference/execution#nautilus_trader.execution.client.ExecutionClient)\]

#### get\_external\_client\_ids(self) → set

Returns the configured external client order IDs.

*   **Return type:** set\[[ClientId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)\]

#### get\_external\_order\_claim(self, InstrumentId instrument\_id) → [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)

Get any external order claim for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the claim.
*   **Return type:** StrategyId or `None`

#### get\_external\_order\_claims\_instruments(self) → set

Get all instrument IDs registered for external order claims.

*   **Return type:** set\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### id

The components ID.

*   **Returns:** ComponentId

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

#### load\_cache(self) → void

Load the cache up from the execution database.

#### manage\_own\_order\_books

If the execution engine should maintain own order books based on commands and events.

*   **Returns:** bool

#### position\_id\_count(self, StrategyId strategy\_id) → int

The position ID count for the given strategy ID.

*   **Parameters:** **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID for the position count.
*   **Return type:** int

#### register\_client(self, ExecutionClient client) → void

Register the given execution client with the execution engine.

If the client.venue is `None` and a default routing client has not been previously registered then will be registered as such.

*   **Parameters:** **client** ([_ExecutionClient_](/docs/latest/api_reference/execution#nautilus_trader.execution.client.ExecutionClient)) – The execution client to register.
*   **Raises:** **ValueError** – If client is already registered with the execution engine.

#### register\_default\_client(self, ExecutionClient client) → void

Register the given client as the default routing client (when a specific venue routing cannot be found).

Any existing default routing client will be overwritten.

*   **Parameters:** **client** ([_ExecutionClient_](/docs/latest/api_reference/execution#nautilus_trader.execution.client.ExecutionClient)) – The client to register.

#### register\_external\_order\_claims(self, Strategy strategy) → void

Register the given strategies external order claim instrument IDs (if any)

*   **Parameters:** **strategy** ([_Strategy_](/docs/latest/api_reference/trading#nautilus_trader.trading.Strategy)) – The strategy for the registration.
*   **Raises:** [**InvalidConfiguration**](/docs/latest/api_reference/config#nautilus_trader.common.config.InvalidConfiguration) – If a strategy is already registered to claim external orders for an instrument ID.

#### register\_oms\_type(self, Strategy strategy) → void

Register the given trading strategies OMS (Order Management System) type.

*   **Parameters:** **strategy** ([_Strategy_](/docs/latest/api_reference/trading#nautilus_trader.trading.Strategy)) – The strategy for the registration.

#### register\_venue\_routing(self, ExecutionClient client, Venue venue) → void

Register the given client to route orders to the given venue.

Any existing client in the routing map for the given venue will be overwritten.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue to route orders to.
    *   **client** ([_ExecutionClient_](/docs/latest/api_reference/execution#nautilus_trader.execution.client.ExecutionClient)) – The client for the venue routing.

#### registered\_clients

list\[ClientId\]

Return the execution clients registered with the engine.

*   **Return type:** list\[[ClientId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)\]
*   **Type:** ExecutionEngine.registered\_clients

#### report\_count

‘int’

The total count of reports received by the engine.

*   **Returns:** int
*   **Type:** report\_count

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

#### set\_convert\_quote\_qty\_to\_base(self, bool value) → void

Set the convert\_quote\_qty\_to\_base flag with the given value.

*   **Parameters:** **value** (_bool_) – The value to set.

#### set\_manage\_own\_order\_books(self, bool value) → void

Set the manage\_own\_order\_books setting with the given value.

*   **Parameters:** **value** (_bool_) – The value to set.

#### shutdown\_system(self, str reason=None) → void

Initiate a system-wide shutdown by generating and publishing a ShutdownSystem command.

The command is handled by the system’s NautilusKernel, which will invoke either stop (synchronously) or stop\_async (asynchronously) depending on the execution context and the presence of an active event loop.

*   **Parameters:** **reason** (_str_ _,_ _optional_) – The reason for issuing the shutdown command.

#### snapshot\_orders

If order state snapshots should be persisted.

*   **Returns:** bool

#### snapshot\_positions

If position state snapshots should be persisted.

*   **Returns:** bool

#### snapshot\_positions\_interval\_secs

The interval (seconds) at which additional position state snapshots are persisted.

*   **Returns:** double

#### snapshot\_positions\_timer\_name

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

#### stop\_clients(self) → void

Stop the registered clients.

#### trader\_id

The trader ID associated with the component.

*   **Returns:** TraderId

#### type

The components type.

*   **Returns:** type

## Class: LiveRiskEngine

Bases: [`RiskEngine`](/docs/latest/api_reference/risk#nautilus_trader.risk.engine.RiskEngine)

Provides a high-performance asynchronous live risk engine.

*   **Parameters:**
    *   **loop** (_asyncio.AbstractEventLoop_) – The event loop for the engine.
    *   **portfolio** ([_PortfolioFacade_](/docs/latest/api_reference/portfolio#nautilus_trader.portfolio.PortfolioFacade)) – The portfolio for the engine.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the engine.
    *   **cache** ([_CacheFacade_](/docs/latest/api_reference/cache#nautilus_trader.cache.base.CacheFacade)) – The read-only cache for the engine.
    *   **clock** ([_LiveClock_](/docs/latest/api_reference/common#nautilus_trader.common.component.LiveClock)) – The clock for the engine.
    *   **config** ([_LiveRiskEngineConfig_](/docs/latest/api_reference/config#nautilus_trader.live.config.LiveRiskEngineConfig)) – The configuration for the instance.
*   **Raises:** **TypeError** – If config is not of type LiveRiskEngineConfig.

#### get\_cmd\_queue\_task() → Task | None

Return the internal command queue task for the engine.

*   **Return type:** asyncio.Task or `None`

#### get\_evt\_queue\_task() → Task | None

Return the internal event queue task for the engine.

*   **Return type:** asyncio.Task or `None`

#### cmd\_qsize() → int

Return the number of Command messages buffered on the internal queue.

*   **Return type:** int

#### evt\_qsize() → int

Return the number of Event messages buffered on the internal queue.

*   **Return type:** int

#### kill() → None

Kill the engine by abruptly canceling the queue task and calling stop.

#### execute(command: [Command](/docs/latest/api_reference/core#nautilus_trader.core.message.Command)) → None

Execute the given command.

If the internal queue is at or near capacity, it logs a warning (throttled) and schedules an asynchronous put() operation. This ensures all messages are eventually enqueued and processed without blocking the caller when the queue is full.

*   **Parameters:** **command** ([_Command_](/docs/latest/api_reference/core#nautilus_trader.core.Command)) – The command to execute.

#### WARNING

This method is not thread-safe and should only be called from the same thread the event loop is running on. Calling it from a different thread may lead to unexpected behavior.

#### process(event: [Event](/docs/latest/api_reference/core#nautilus_trader.core.message.Event)) → None

Process the given event.

If the internal queue is at or near capacity, it logs a warning (throttled) and schedules an asynchronous put() operation. This ensures all messages are eventually enqueued and processed without blocking the caller when the queue is full.

*   **Parameters:** **event** ([_Event_](/docs/latest/api_reference/core#nautilus_trader.core.Event)) – The event to process.

#### command\_count

The total count of commands received by the engine.

*   **Returns:** int

#### debug

If debug mode is active (will provide extra debug logging).

*   **Returns:** bool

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

#### event\_count

The total count of events received by the engine.

*   **Returns:** int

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

#### is\_bypassed

If the risk engine is completely bypassed.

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

#### max\_notional\_per\_order(self, InstrumentId instrument\_id)

Return the current maximum notional per order for the given instrument ID.

*   **Return type:** Decimal or `None`

#### max\_notionals\_per\_order(self) → dict

Return the current maximum notionals per order settings.

*   **Return type:** dict\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), Decimal\]

#### max\_order\_modify\_rate(self) → tuple

Return the current maximum order modify rate limit setting.

*   **Returns:** The limit per timedelta interval.
*   **Return type:** (int, timedelta)

#### max\_order\_submit\_rate(self) → tuple

Return the current maximum order submit rate limit setting.

*   **Returns:** The limit per timedelta interval.
*   **Return type:** (int, timedelta)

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

#### set\_max\_notional\_per\_order(self, InstrumentId instrument\_id, new\_value) → void

Set the maximum notional value per order for the given instrument ID.

Passing a new\_value of `None` will disable the pre-trade risk max notional check.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the max notional.
    *   **new\_value** (_integer_ _,_ _float_ _,_ _string_ _or_ _Decimal_) – The max notional value to set.
*   **Raises:**
    *   **decimal.InvalidOperation** – If new\_value not a valid input for decimal.Decimal.
    *   **ValueError** – If new\_value is not `None` and not positive.

#### set\_trading\_state(self, TradingState state) → void

Set the trading state for the engine.

*   **Parameters:** **state** (_TradingState_) – The state to set.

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

#### trader\_id

The trader ID associated with the component.

*   **Returns:** TraderId

#### trading\_state

The current trading state for the engine.

*   **Returns:** TradingState

#### type

The components type.

*   **Returns:** type

## Class: TradingNode

Bases: `object`

Provides an asynchronous network node for live trading.

*   **Parameters:**
    *   **config** ([_TradingNodeConfig_](/docs/latest/api_reference/config#nautilus_trader.live.config.TradingNodeConfig) _,_ _optional_) – The configuration for the instance.
    *   **loop** (_asyncio.AbstractEventLoop_ _,_ _optional_) – The event loop for the node. If `None` then will get the running event loop internally.

### _property_ trader\_id _: [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)_

Return the nodes trader ID.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)

### _property_ machine\_id _: str_

Return the nodes machine ID.

*   **Return type:** str

### _property_ instance\_id _: [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.uuid.UUID4)_

Return the nodes instance ID.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

### _property_ trader _: [Trader](/docs/latest/api_reference/trading#nautilus_trader.trading.trader.Trader)_

Return the nodes internal trader.

*   **Return type:** [Trader](/docs/latest/api_reference/trading#nautilus_trader.trading.Trader)

### _property_ cache _: [CacheFacade](/docs/latest/api_reference/cache#nautilus_trader.cache.base.CacheFacade)_

Return the nodes internal read-only cache.

*   **Return type:** [CacheFacade](/docs/latest/api_reference/cache#nautilus_trader.cache.base.CacheFacade)

### _property_ portfolio _: [PortfolioFacade](/docs/latest/api_reference/portfolio#nautilus_trader.portfolio.base.PortfolioFacade)_

Return the nodes internal read-only portfolio.

*   **Return type:** [PortfolioFacade](/docs/latest/api_reference/portfolio#nautilus_trader.portfolio.PortfolioFacade)

#### is\_running() → bool

Return whether the trading node is running.

*   **Return type:** bool

#### is\_built() → bool

Return whether the trading node clients are built.

*   **Return type:** bool

#### get\_event\_loop() → AbstractEventLoop | None

Return the event loop of the trading node.

*   **Return type:** asyncio.AbstractEventLoop or `None`

#### get\_logger() → [Logger](/docs/latest/api_reference/common#nautilus_trader.common.component.Logger)

Return the logger for the trading node.

*   **Return type:** [Logger](/docs/latest/api_reference/common#nautilus_trader.common.component.Logger)

#### add\_stream\_processor(callback: Callable) → None

Add the given stream processor callback.

*   **Parameters:** **callback** (_Callable_) – The callback to add.

#### add\_data\_client\_factory(name: str, factory: type\[LiveDataClientFactory\]) → None

Add the given data client factory to the node.

*   **Parameters:**
    *   **name** (_str_) – The name of the client factory.
    *   **factory** (_type_ \*\[\*_LiveDataClientFactory_ _\]_) – The factory class to add.
*   **Raises:**
    *   **ValueError** – If name is not a valid string.
    *   **KeyError** – If name has already been added.

#### add\_exec\_client\_factory(name: str, factory: type\[LiveExecClientFactory\]) → None

Add the given execution client factory to the node.

*   **Parameters:**
    *   **name** (_str_) – The name of the client factory.
    *   **factory** (_type_ \*\[\*_LiveExecutionClientFactory_ _\]_) – The factory class to add.
*   **Raises:**
    *   **ValueError** – If name is not a valid string.
    *   **KeyError** – If name has already been added.

#### build() → None

Build the nodes clients.

#### run(raise\_exception: bool = False) → None

Start and run the trading node.

*   **Parameters:** **raise\_exception** (_bool_ _,_ _default False_) – If runtime exceptions should be re-raised as well as being logged.

#### publish\_bus\_message(bus\_msg: BusMessage) → None

Publish bus message on the internal message bus.

Note the message will not be published externally.

*   **Parameters:** **bus\_msg** (_nautilus\_pyo3.BusMessage_) – The bus message to publish.

### _async_ run\_async() → None

Start and run the trading node asynchronously.

#### stop() → None

Stop the trading node gracefully.

After a specified delay the internal Trader residual state will be checked.

If save strategy is configured, then strategy states will be saved.

### _async_ stop\_async() → None

Stop the trading node gracefully, asynchronously.

After a specified delay the internal Trader residual state will be checked.

If save strategy is configured, then strategy states will be saved.

#### dispose() → None

Dispose of the trading node.

Gracefully shuts down the executor and event loop.

## Class: TradingNodeBuilder

Bases: `object`

Provides building services for a trading node.

*   **Parameters:**
    *   **loop** (_asyncio.AbstractEventLoop_) – The event loop for the clients.
    *   **data\_engine** ([_LiveDataEngine_](#nautilus_trader.live.data_engine.LiveDataEngine)) – The data engine for the trading node.
    *   **exec\_engine** ([_LiveExecutionEngine_](#nautilus_trader.live.execution_engine.LiveExecutionEngine)) – The execution engine for the trading node.
    *   **portfolio** ([_Portfolio_](/docs/latest/api_reference/portfolio#nautilus_trader.portfolio.Portfolio)) – The portfolio for the trading node.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the trading node.
    *   **cache** ([_Cache_](/docs/latest/api_reference/cache#nautilus_trader.cache.Cache)) – The cache for building clients.
    *   **clock** ([_LiveClock_](/docs/latest/api_reference/common#nautilus_trader.common.component.LiveClock)) – The clock for building clients.
    *   **logger** ([_Logger_](/docs/latest/api_reference/common#nautilus_trader.common.component.Logger)) – The logger for building clients.
    *   **log** ([_Logger_](/docs/latest/api_reference/common#nautilus_trader.common.component.Logger)) – The trading nodes logger.

#### add\_data\_client\_factory(name: str, factory: type\[LiveDataClientFactory\]) → None

Add the given data client factory to the builder.

*   **Parameters:**
    *   **name** (_str_) – The name of the client.
    *   **factory** (_type_ \*\[\*_LiveDataClientFactory_ _\]_) – The factory to add.
*   **Raises:**
    *   **ValueError** – If name is not a valid string.
    *   **KeyError** – If name has already been added.

#### add\_exec\_client\_factory(name: str, factory: type\[LiveExecClientFactory\]) → None

Add the given client factory to the builder.

*   **Parameters:**
    *   **name** (_str_) – The name of the client.
    *   **factory** (_type_ \*\[\*_LiveExecClientFactory_ _\]_) – The factory to add.
*   **Raises:**
    *   **ValueError** – If name is not a valid string.
    *   **KeyError** – If name has already been added.

#### build\_data\_clients(config: dict\[str, [LiveDataClientConfig](/docs/latest/api_reference/config#nautilus_trader.live.config.LiveDataClientConfig)\]) → None

Build the data clients with the given configuration.

*   **Parameters:** **config** (_dict_ \*\[\*_str_ _,_ [_ImportableConfig_](/docs/latest/api_reference/config#nautilus_trader.common.config.ImportableConfig) _|_ [_LiveDataClientConfig_](/docs/latest/api_reference/config#nautilus_trader.live.config.LiveDataClientConfig) _\]_) – The data clients configuration.

#### build\_exec\_clients(config: dict\[str, [LiveExecClientConfig](/docs/latest/api_reference/config#nautilus_trader.live.config.LiveExecClientConfig)\]) → None

Build the execution clients with the given configuration.

*   **Parameters:** **config** (_dict_ \*\[\*_str_ _,_ [_ImportableConfig_](/docs/latest/api_reference/config#nautilus_trader.common.config.ImportableConfig) _|_ [_LiveExecClientConfig_](/docs/latest/api_reference/config#nautilus_trader.live.config.LiveExecClientConfig) _\]_) – The execution clients configuration.

---

