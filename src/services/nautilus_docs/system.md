

# System

## Class: NautilusKernel

Bases: `object`

Provides the core Nautilus system kernel.

The kernel is common between `backtest`, `sandbox` and `live` environment context types.

*   **Parameters:**
    *   **name** (_str_) – The name for the kernel (will prepend all log messages).
    *   **config** ([_NautilusKernelConfig_](/docs/latest/api_reference/config#nautilus_trader.system.config.NautilusKernelConfig)) – The configuration for the kernel instance.
    *   **loop** (_asyncio.AbstractEventLoop_ _,_ _optional_) – The event loop for the kernel.
    *   **loop\_sig\_callback** (_Callable_ _,_ _optional_) – The callback for the signal handler.
*   **Raises:**
    *   **ValueError** – If name is not a valid string.
    *   **TypeError** – If any configuration object is not of the expected type.
    *   [**InvalidConfiguration**](/docs/latest/api_reference/config#nautilus_trader.common.config.InvalidConfiguration) – If any configuration object is mismatched with the environment context, (live configurations for ‘backtest’, or backtest configurations for ‘live’).
    *   [**InvalidConfiguration**](/docs/latest/api_reference/config#nautilus_trader.common.config.InvalidConfiguration) – If LoggingConfig.bypass\_logging is set true in a LIVE context.

### _property_ environment _: [Environment](/docs/latest/api_reference/common#nautilus_trader.common.Environment)_

Return the kernels environment context { `BACKTEST`, `SANDBOX`, `LIVE` }.

*   **Return type:** [Environment](/docs/latest/api_reference/common#nautilus_trader.common.Environment)

### _property_ loop _: AbstractEventLoop_

Return the kernels event loop.

*   **Return type:** AbstractEventLoop

### _property_ loop\_sig\_callback _: Callable | None_

Return the kernels signal handling callback.

*   **Return type:** Callable or `None`

### _property_ executor _: ThreadPoolExecutor | None_

Return the kernels default executor.

*   **Return type:** ThreadPoolExecutor or `None`

### _property_ name _: str_

Return the kernels name.

*   **Return type:** str

### _property_ trader\_id _: [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)_

Return the kernels trader ID.

*   **Return type:** [TraderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)

### _property_ machine\_id _: str_

Return the kernels machine ID.

*   **Return type:** str

### _property_ instance\_id _: [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.uuid.UUID4)_

Return the kernels instance ID.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

### _property_ ts\_created _: int_

Return the UNIX timestamp (nanoseconds) when the kernel was created.

*   **Return type:** int

### _property_ ts\_started _: int | None_

Return the UNIX timestamp (nanoseconds) when the kernel was last started.

*   **Return type:** int or `None`

### _property_ ts\_shutdown _: int | None_

Return the UNIX timestamp (nanoseconds) when the kernel was last shutdown.

*   **Return type:** int or `None`

### _property_ load\_state _: bool_

If the kernel has been configured to load actor and strategy state.

*   **Return type:** bool

### _property_ save\_state _: bool_

If the kernel has been configured to save actor and strategy state.

*   **Return type:** bool

### _property_ clock _: [Clock](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)_

Return the kernels clock.

*   **Return type:** [Clock](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)

### _property_ logger _: [Logger](/docs/latest/api_reference/common#nautilus_trader.common.component.Logger)_

Return the kernels logger.

*   **Return type:** [Logger](/docs/latest/api_reference/common#nautilus_trader.common.component.Logger)

### _property_ msgbus _: [MessageBus](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)_

Return the kernels message bus.

*   **Return type:** [MessageBus](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)

### _property_ msgbus\_serializer _: [MessageBus](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)_

Return the kernels message bus serializer (if created).

*   **Return type:** MsgSpecSerializer or `None`

### _property_ msgbus\_database _: [MessageBus](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)_

Return the kernels message bus database (if created).

*   **Return type:** RedisMessageBusDatabase or `None`

### _property_ cache _: [CacheFacade](/docs/latest/api_reference/cache#nautilus_trader.cache.base.CacheFacade)_

Return the kernels read-only cache instance.

*   **Return type:** [CacheFacade](/docs/latest/api_reference/cache#nautilus_trader.cache.base.CacheFacade)

### _property_ portfolio _: [PortfolioFacade](/docs/latest/api_reference/portfolio#nautilus_trader.portfolio.base.PortfolioFacade)_

Return the kernels read-only portfolio instance.

*   **Return type:** [PortfolioFacade](/docs/latest/api_reference/portfolio#nautilus_trader.portfolio.PortfolioFacade)

### _property_ data\_engine _: [DataEngine](/docs/latest/api_reference/data#nautilus_trader.data.engine.DataEngine)_

Return the kernels data engine.

*   **Return type:** [DataEngine](/docs/latest/api_reference/data#nautilus_trader.data.engine.DataEngine)

### _property_ risk\_engine _: [RiskEngine](/docs/latest/api_reference/risk#nautilus_trader.risk.engine.RiskEngine)_

Return the kernels risk engine.

*   **Return type:** [RiskEngine](/docs/latest/api_reference/risk#nautilus_trader.risk.engine.RiskEngine)

### _property_ exec\_engine _: [ExecutionEngine](/docs/latest/api_reference/execution#nautilus_trader.execution.engine.ExecutionEngine)_

Return the kernels execution engine.

*   **Return type:** [ExecutionEngine](/docs/latest/api_reference/execution#nautilus_trader.execution.engine.ExecutionEngine)

### _property_ emulator _: [OrderEmulator](/docs/latest/api_reference/execution#nautilus_trader.execution.emulator.OrderEmulator)_

Return the kernels order emulator.

*   **Return type:** [OrderEmulator](/docs/latest/api_reference/execution#nautilus_trader.execution.emulator.OrderEmulator)

### _property_ trader _: [Trader](/docs/latest/api_reference/trading#nautilus_trader.trading.trader.Trader)_

Return the kernels trader instance.

*   **Return type:** [Trader](/docs/latest/api_reference/trading#nautilus_trader.trading.Trader)

### _property_ writer _: [StreamingFeatherWriter](/docs/latest/api_reference/persistence#nautilus_trader.persistence.writer.StreamingFeatherWriter) | None_

Return the kernels writer.

*   **Return type:** StreamingFeatherWriter or `None`

### _property_ catalogs _: dict\[str, [ParquetDataCatalog](/docs/latest/api_reference/persistence#nautilus_trader.persistence.catalog.parquet.ParquetDataCatalog)\]_

Return the kernel’s list of data catalogs.

*   **Return type:** dict\[str, [ParquetDataCatalog](/docs/latest/api_reference/persistence#nautilus_trader.persistence.catalog.parquet.ParquetDataCatalog)\]

#### get\_log\_guard() → LogGuard | [LogGuard](/docs/latest/api_reference/common#nautilus_trader.common.component.LogGuard) | None

Return the global logging subsystems log guard.

May return `None` if the logging subsystem was already initialized.

*   **Return type:** nautilus\_pyo3.LogGuard | [LogGuard](/docs/latest/api_reference/common#nautilus_trader.common.component.LogGuard) | None

#### is\_running() → bool

Return whether the kernel is running.

*   **Return type:** bool

#### start() → None

Start the Nautilus system kernel.

### _async_ start\_async() → None

Start the Nautilus system kernel in an asynchronous context with an event loop.

*   **Raises:** **RuntimeError** – If no event loop has been assigned to the kernel.

#### stop() → None

Stop the Nautilus system kernel.

### _async_ stop\_async() → None

Stop the Nautilus system kernel asynchronously.

After a specified delay the internal Trader residual state will be checked.

If save strategy is configured, then strategy states will be saved.

*   **Raises:** **RuntimeError** – If no event loop has been assigned to the kernel.

#### dispose() → None

Dispose of the Nautilus kernel, releasing system resources.

Calling this method multiple times has the same effect as calling it once (it is idempotent). Once called, it cannot be reversed, and no other methods should be called on this instance.

#### cancel\_all\_tasks() → None

Cancel all tasks currently running for the Nautilus kernel.

This method handles task cancellation in both synchronous and asynchronous contexts:

*   1.  All pending tasks are identified and given a cancellation signal.
*   2.  The kernel waits until the shutdown timeout for tasks to conclude or raise exceptions.
*   3.  Any tasks that remain unresponsive or encounter errors are logged.
*   4.  If the event loop is still active, the cancellation proceeds asynchronously; otherwise, it’s handled immediately.

*   **Raises:** **RuntimeError** – If no event loop has been assigned to the kernel.

---

