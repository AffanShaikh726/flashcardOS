export const flashcards = [
    {
      "question": "1. What is an Operating System?",
      "answer": "<h3>Definition:</h3>A program that acts as an intermediary between a user of a computer and the computer hardware.<br><br><h3>Goals:</h3><ul><li>Execute user programs and make solving user problems easier</li><li>Make the computer system convenient to use</li><li>Use the computer hardware in an efficient manner</li></ul>"
    },
    {
      "question": "2. What are the four components of a Computer System?",
      "answer": "<h3>Four Components:</h3><ul><li><strong>Hardware:</strong> Provides basic computing resources (CPU, memory, I/O devices)</li><li><strong>Operating System:</strong> Controls and coordinates use of hardware among various applications and users</li><li><strong>Application Programs:</strong> Define the ways system resources are used to solve user problems</li><li><strong>Users:</strong> People, machines, other computers</li></ul>"
    },
    {
      "question": "3. What are the three main objectives of an Operating System?",
      "answer": "<h3>Objectives:</h3><ul><li><strong>Convenience:</strong> Make the computer easier to use</li><li><strong>Efficiency:</strong> Maximize the use of system resources</li><li><strong>Ability to evolve:</strong> Permit development, testing, and introduction of new system functions without interfering with service</li></ul>"
    },
    {
      "question": "4. What are the services provided by an Operating System?",
      "answer": "<h3>OS Services:</h3><ul><li>User interface</li><li>Program execution</li><li>I/O operations</li><li>File system manipulation</li><li>Communication (between processes)</li><li>Error detection</li><li>Resource allocation</li><li>Accounting</li><li>Protection and security</li></ul>"
    },
    {
      "question": "5. What is the purpose of System Calls?",
      "answer": "<h3>System Calls:</h3>Provide an interface between a process and the operating system<br><br><h3>Purposes:</h3><ul><li>Allow user-level processes to request services from the OS</li><li>Used for file operations, process management, device management, etc.</li></ul>"
    },
    {
      "question": "6. List and describe the types of System Calls.",
      "answer": "<h3>Types of System Calls:</h3><ul><li><strong>Process Control:</strong> End, abort, load, execute</li><li><strong>File Management:</strong> Create, open, read, write</li><li><strong>Device Management:</strong> Request, release, read, write</li><li><strong>Information Maintenance:</strong> Get/set time, system info</li><li><strong>Communications:</strong> Send, receive messages</li><li><strong>Protection:</strong> Control access permissions</li></ul>"
    },
    {
      "question": "7. Explain the concept of Dual-Mode Operation.",
      "answer": "<h3>Dual-Mode Operation:</h3>Ensures system security and stability<br><br><h3>Modes:</h3><ul><li><strong>User Mode:</strong> Limited access</li><li><strong>Kernel Mode:</strong> Full system access</li></ul><br><h3>Mechanism:</h3><ul><li>Mode bit distinguishes modes</li><li>System call sets kernel mode</li><li>Return sets user mode</li></ul>"
    },
    {
      "question": "8. What is a Process?",
      "answer": "<h3>Process:</h3>A program in execution<br><br><h3>Characteristics:</h3><ul><li>Requires resources: CPU, memory, files, I/O</li><li>Has a program counter and execution context</li><li>Can be single-threaded or multi-threaded</li></ul>"
    },
    {
      "question": "9. What is the role of the OS in Process Management?",
      "answer": "<h3>Process Management Responsibilities:</h3><ul><li>Process creation and deletion</li><li>Suspending and resuming processes</li><li>Providing mechanisms for synchronization</li><li>Facilitating inter-process communication</li><li>Deadlock handling</li></ul>"
    },
    {
      "question": "10. What is Main Memory and how does OS manage it?",
      "answer": "<h3>Main Memory:</h3>Large array of words/bytes where programs and data reside<br><br><h3>Memory Management:</h3><ul><li>Track which parts are used/free</li><li>Allocate/deallocate as needed</li><li>Decide which processes to move in/out</li></ul>"
    },
    {
      "question": "11. Describe File-System Management by the OS.",
      "answer": "<h3>File-System Responsibilities:</h3><ul><li>Create/delete files and directories</li><li>Support primitives for file manipulation</li><li>Map files onto storage</li><li>Backup and protection mechanisms</li></ul>"
    },
    {
      "question": "12. How does the OS handle Mass-Storage Management?",
      "answer": "<h3>Mass-Storage Management:</h3><ul><li>Free-space management</li><li>Storage allocation</li><li>Disk scheduling</li></ul><br><h3>Importance:</h3>Performance of entire system can depend on disk subsystem algorithms"
    },
    {
      "question": "13. What is the difference between Resource Allocator and Control Program?",
      "answer": "<h3>Resource Allocator:</h3><ul><li>Manages all resources</li><li>Resolves conflicting requests</li></ul><br><h3>Control Program:</h3><ul><li>Controls execution of programs</li><li>Prevents improper use of resources</li></ul>"
    },
    {
      "question": "14. What is a Bootstrap Program?",
      "answer": "<h3>Bootstrap Program:</h3>Loaded at system startup<br><br><h3>Functions:</h3><ul><li>Stored in ROM or EEPROM</li><li>Initializes hardware</li><li>Loads and starts OS kernel</li></ul>"
    },
    {
      "question": "15. What is an Interrupt?",
      "answer": "<h3>Interrupt:</h3>A signal that halts the CPU to service events<br><br><h3>Steps:</h3><ul><li>Transfers control to interrupt service routine</li><li>Saves current program state</li><li>Restores state after handling</li></ul>"
    },
    {
      "question": "16. What is the difference between Trap and Exception?",
      "answer": "<h3>Trap:</h3>Software-generated interrupt<br><h3>Exception:</h3>Arises from program errors<br><br><h3>Causes:</h3><ul><li>Division by zero</li><li>Invalid memory access</li><li>System call</li></ul>"
    },
    {
      "question": "17. What is Caching in Operating Systems?",
      "answer": "<h3>Caching:</h3>Storing data in faster storage<br><br><h3>Purpose:</h3><ul><li>Reduce access time</li><li>Improve performance</li></ul><h3>Concepts:</h3><ul><li>Cache hit/miss</li><li>Replacement policies</li></ul>"
    },
    {
      "question": "18. What are Kernel Data Structures?",
      "answer": "<h3>Kernel Data Structures:</h3><ul><li>Used for process, memory, file, device management</li><li>Examples: linked lists, queues, trees, bitmaps</li><li>Efficient data access and manipulation</li></ul>"
    },
    {
      "question": "19. What is the difference between API and System Call?",
      "answer": "<h3>API:</h3>High-level interface for user programs<br><h3>System Call:</h3>Low-level interface to OS services<br><br><h3>Relation:</h3><ul><li>API uses system calls internally</li></ul>"
    },
    {
      "question": "20. What is a Computing Environment?",
      "answer": "<h3>Types:</h3><ul><li>Traditional</li><li>Client-server</li><li>Peer-to-peer</li><li>Distributed</li><li>Cloud computing</li><li>Mobile and embedded</li></ul>"
    },
    {
        "question": "21. What is Virtual Memory?",
        "answer": "<h3>Virtual Memory:</h3>Allows execution of processes not completely in memory<br><br><h3>Benefits:</h3><ul><li>Programs can be larger than physical memory</li><li>More processes can be run concurrently</li><li>Reduces I/O operations</li><li>Enables memory protection</li></ul>"
      },
      {
        "question": "22. What is Swapping in Operating Systems?",
        "answer": "<h3>Swapping:</h3>Moving a process in and out of main memory to secondary storage<br><br><h3>Purpose:</h3><ul><li>Free up memory space</li><li>Support multiprogramming</li><li>Used in conjunction with virtual memory</li></ul>"
      },
      {
        "question": "23. What are the major OS design approaches?",
        "answer": "<h3>Design Approaches:</h3><ul><li><strong>Monolithic:</strong> Single large kernel with all functionality</li><li><strong>Layered:</strong> Organized into layers, each built on lower layers</li><li><strong>Microkernel:</strong> Only essential functions in kernel, others in user space</li><li><strong>Modular:</strong> Components are separate, dynamically loadable</li></ul>"
      },
      {
        "question": "24. Describe the Layered Architecture of Operating Systems.",
        "answer": "<h3>Layered Structure:</h3><ul><li>OS divided into layers</li><li>Each layer uses only services of lower layers</li><li>Improves modularity and debugging</li><li>Examples: THE system, early UNIX versions</li></ul>"
      },
      {
        "question": "25. What are the advantages and disadvantages of Microkernel Architecture?",
        "answer": "<h3>Advantages:</h3><ul><li>Better security and reliability</li><li>Easier to extend and port</li></ul><br><h3>Disadvantages:</h3><ul><li>Performance overhead from user-kernel communication</li><li>More complex message passing</li></ul>"
      },
      {
        "question": "26. What is a Modular Operating System?",
        "answer": "<h3>Modular OS:</h3>Uses loadable modules for flexibility<br><br><h3>Features:</h3><ul><li>Each module communicates via interfaces</li><li>Supports dynamic loading/unloading</li><li>Examples: Linux, Solaris</li></ul>"
      },
      {
        "question": "27. What is a Hybrid Operating System?",
        "answer": "<h3>Hybrid OS:</h3>Combines multiple architectural models<br><br><h3>Examples:</h3><ul><li><strong>Windows:</strong> Mostly monolithic with microkernel aspects</li><li><strong>Mac OS:</strong> Combines layered structure and microkernel (Mach)</li><li><strong>Linux:</strong> Monolithic with loadable modules</li></ul>"
      },
      {
        "question": "28. What is the Booting Process of an Operating System?",
        "answer": "<h3>Booting:</h3>Starting a computer by loading the operating system<br><br><h3>Steps:</h3><ul><li>BIOS executes from ROM</li><li>Finds and loads bootloader (e.g., GRUB)</li><li>Bootloader loads OS kernel</li><li>OS initializes system and starts services</li></ul>"
      },
      {
        "question": "29. What is System Generation (SYSGEN)?",
        "answer": "<h3>System Generation:</h3>Tailoring the OS to specific hardware<br><br><h3>Includes:</h3><ul><li>Gathering device and configuration info</li><li>Compiling a system-specific kernel</li><li>Used for optimizing performance</li></ul>"
      },
      {
        "question": "30. What is an Operating System Interface?",
        "answer": "<h3>OS Interface:</h3>Interaction point between users/programs and OS<br><br><h3>Types:</h3><ul><li><strong>CLI:</strong> Command-line interface</li><li><strong>GUI:</strong> Graphical user interface</li><li><strong>API:</strong> Application programming interface</li></ul>"
      },
      {
        "question": "31. What are the goals of Protection and Security in OS?",
        "answer": "<h3>Protection:</h3>Control access of users/processes to system resources<br><h3>Security:</h3>Defend against external/internal threats<br><br><h3>Goals:</h3><ul><li>Prevent unauthorized access</li><li>Ensure safe execution of processes</li><li>Authenticate users</li></ul>"
      },
      {
        "question": "32. What is the role of the Timer in an OS?",
        "answer": "<h3>Timer:</h3>Used to regain control from a process<br><br><h3>Function:</h3><ul><li>Interrupts the CPU after a time period</li><li>Prevents infinite loops</li><li>Used for scheduling and fairness</li></ul>"
      },
      {
        "question": "33. What is the purpose of Device Drivers?",
        "answer": "<h3>Device Driver:</h3>Software module that manages a hardware device<br><br><h3>Roles:</h3><ul><li>Translate OS commands to hardware-specific actions</li><li>Handle I/O operations</li><li>Provide abstraction to OS</li></ul>"
      },
      {
        "question": "34. What is Emulation and how does it differ from Virtualization?",
        "answer": "<h3>Emulation:</h3>Simulates hardware in software<br><h3>Virtualization:</h3>Runs OS directly on native hardware via Virtual Machine Manager<br><br><h3>Key Difference:</h3>Emulation is slower and supports cross-platform; virtualization is faster and runs on same architecture"
      },
      {
        "question": "35. What is Direct Memory Access (DMA)?",
        "answer": "<h3>DMA:</h3>Allows devices to send/receive data to/from memory without CPU involvement<br><br><h3>Benefits:</h3><ul><li>Frees up CPU for other tasks</li><li>Efficient block transfers</li><li>Only one interrupt per block transfer</li></ul>"
      },
      {
        "question": "36. What is the purpose of I/O Subsystems in OS?",
        "answer": "<h3>I/O Subsystems:</h3>Handle all I/O operations<br><br><h3>Functions:</h3><ul><li>Buffering</li><li>Caching</li><li>Spooling</li><li>Device-reserved scheduling</li></ul>"
      },
      {
        "question": "37. What is the difference between Spooling and Buffering?",
        "answer": "<h3>Spooling:</h3>Overlaps I/O of one job with computation of another<br><h3>Buffering:</h3>Storage of data in memory while transferring between devices<br><br><h3>Use:</h3>Both improve I/O efficiency"
      },
      {
        "question": "38. What is a System Program?",
        "answer": "<h3>System Programs:</h3>Provide user environment for program development and execution<br><br><h3>Categories:</h3><ul><li>File manipulation</li><li>Status info</li><li>Programming support</li><li>Communications</li><li>Background services</li></ul>"
      },
      {
        "question": "39. What are the types of Operating System structures?",
        "answer": "<h3>Structures:</h3><ul><li>Simple (MS-DOS)</li><li>Layered</li><li>Microkernel</li><li>Modular</li><li>Hybrid</li></ul>"
      },
      {
        "question": "40. What is the difference between Policy and Mechanism in OS design?",
        "answer": "<h3>Policy:</h3>What is to be done<br><h3>Mechanism:</h3>How to do it<br><br><h3>Example:</h3><ul><li>Policy: CPU scheduling</li><li>Mechanism: Timer interrupt</li></ul>"
      },
      {
        "question": "41. What are the types of Operating System User Interfaces?",
        "answer": "<h3>User Interfaces:</h3><ul><li><strong>CLI (Command Line):</strong> Text-based commands</li><li><strong>GUI (Graphical):</strong> Visual interfaces with icons and windows</li><li><strong>Batch:</strong> Commands grouped into jobs, no user interaction</li><li><strong>Touchscreen:</strong> Gesture-based interaction</li></ul>"
      },
      {
        "question": "42. What is the role of the Command Line Interface (CLI)?",
        "answer": "<h3>CLI:</h3>Provides a text-based interface to interact with the OS<br><br><h3>Features:</h3><ul><li>Efficient for advanced users</li><li>Uses shell programs (bash, sh, etc.)</li><li>Supports scripting for automation</li></ul>"
      },
      {
        "question": "43. What are the components of a Command Interpreter?",
        "answer": "<h3>Command Interpreter:</h3>Reads and executes user commands<br><br><h3>Components:</h3><ul><li>Parsing and syntax checking</li><li>Execution module</li><li>Shell environment management</li></ul>"
      },
      {
        "question": "44. What is the purpose of System Calls?",
        "answer": "<h3>System Calls:</h3>Interface between process and OS<br><br><h3>Used for:</h3><ul><li>Process control</li><li>File and device manipulation</li><li>Information maintenance</li><li>Communication</li></ul>"
      },
      {
        "question": "45. What is the difference between API and System Calls?",
        "answer": "<h3>API:</h3>High-level interface for programmers<br><h3>System Call:</h3>Low-level OS service interface<br><br><h3>Key Point:</h3>APIs call system calls internally, offering abstraction"
      },
      {
        "question": "46. What are the five categories of System Calls?",
        "answer": "<h3>System Call Categories:</h3><ul><li><strong>Process Control</strong></li><li><strong>File Management</strong></li><li><strong>Device Management</strong></li><li><strong>Information Maintenance</strong></li><li><strong>Communications</strong></li></ul>"
      },
      {
        "question": "47. What are the methods for passing parameters to system calls?",
        "answer": "<h3>Parameter Passing Methods:</h3><ul><li><strong>Registers:</strong> Fast but limited</li><li><strong>Memory block:</strong> Pass block address</li><li><strong>Stack:</strong> Push parameters onto stack</li></ul>"
      },
      {
        "question": "48. What is the role of the OS in system performance?",
        "answer": "<h3>OS Role:</h3>Optimizes resource usage to enhance performance<br><br><h3>Tasks:</h3><ul><li>Efficient scheduling</li><li>Memory and I/O management</li><li>Minimize response and turnaround time</li></ul>"
      },
      {
        "question": "49. How does the OS provide program execution services?",
        "answer": "<h3>Program Execution:</h3>Loads and runs user programs<br><br><h3>Includes:</h3><ul><li>Memory allocation</li><li>Process scheduling</li><li>Error handling</li></ul>"
      },
      {
        "question": "50. What are the differences between Kernel Mode and User Mode?",
        "answer": "<h3>User Mode:</h3>Limited access, used by applications<br><h3>Kernel Mode:</h3>Full access to system resources<br><br><h3>Switch:</h3>Occurs via interrupts, traps, or system calls"
      },
      {
        "question": "51. What is the role of hardware support in dual-mode operation?",
        "answer": "<h3>Dual-Mode Hardware Support:</h3><ul><li>Mode bit determines user/kernel mode</li><li>Prevents illegal access to critical resources</li><li>System calls and interrupts trigger mode switch</li></ul>"
      },
      {
        "question": "52. What are system programs and their types?",
        "answer": "<h3>System Programs:</h3>Support OS functionality and user experience<br><br><h3>Types:</h3><ul><li>File management</li><li>Status info</li><li>File modification</li><li>Programming support</li><li>Program loading/execution</li><li>Communications</li></ul>"
      },
      {
        "question": "53. What are the three main responsibilities of an Operating System?",
        "answer": "<h3>Responsibilities:</h3><ul><li><strong>Resource Management:</strong> CPU, memory, devices</li><li><strong>Process Management:</strong> Scheduling, creation, termination</li><li><strong>User Interface:</strong> CLI, GUI</li></ul>"
      },
      {
        "question": "54. What is a Process Control Block (PCB)?",
        "answer": "<h3>PCB:</h3>Data structure containing process information<br><br><h3>Includes:</h3><ul><li>Process ID</li><li>Program counter</li><li>CPU registers</li><li>Memory limits</li><li>Process state</li></ul>"
      },
      {
        "question": "55. What is the difference between Batch and Time-Sharing systems?",
        "answer": "<h3>Batch:</h3>Non-interactive, jobs submitted together<br><h3>Time-Sharing:</h3>Interactive, supports multi-user environment<br><br><h3>Key:</h3>Time-sharing uses CPU scheduling and rapid switching"
      },
      {
        "question": "56. What is the difference between Multitasking and Multiprogramming?",
        "answer": "<h3>Multiprogramming:</h3>Multiple jobs in memory for CPU utilization<br><h3>Multitasking:</h3>Frequent context switching for interactive response<br><br><h3>Goal:</h3>Keep CPU always busy"
      },
      {
        "question": "57. What is a system call interface (SCI)?",
        "answer": "<h3>SCI:</h3>Interface that connects user programs to system calls<br><br><h3>Responsibilities:</h3><ul><li>Provide safe access to kernel functions</li><li>Transfer control to kernel</li><li>Return results to user space</li></ul>"
      },
      {
        "question": "58. What is the function of the loader?",
        "answer": "<h3>Loader:</h3>Loads compiled programs into memory<br><br><h3>Steps:</h3><ul><li>Allocate memory</li><li>Copy program</li><li>Initialize registers and program counter</li></ul>"
      },
      {
        "question": "59. What are the steps of process execution?",
        "answer": "<h3>Steps:</h3><ul><li>Creation</li><li>Ready state</li><li>Running</li><li>Waiting (if needed)</li><li>Termination</li></ul><br><h3>Managed by:</h3>Process scheduler and dispatcher"
      },
      {
        "question": "60. What is CPU scheduling and why is it important?",
        "answer": "<h3>CPU Scheduling:</h3>Selects process from ready queue for execution<br><br><h3>Importance:</h3><ul><li>Maximizes CPU utilization</li><li>Minimizes wait and response time</li><li>Determines system performance</li></ul>"
      },
      {
        "question": "61. What is the difference between primary and secondary memory?",
        "answer": "<h3>Primary Memory:</h3>Fast, volatile (e.g., RAM)<br><h3>Secondary Memory:</h3>Slower, non-volatile (e.g., HDD)<br><br><h3>Use:</h3>Primary used during execution, secondary for storage"
      },
      {
        "question": "62. What is the purpose of I/O Control Systems?",
        "answer": "<h3>I/O Control System:</h3>Manages interaction between OS and hardware<br><br><h3>Functions:</h3><ul><li>Device drivers</li><li>Interrupt handlers</li><li>Communication with hardware controllers</li></ul>"
      },
      {
        "question": "63. What are the components of a system boot process?",
        "answer": "<h3>Boot Process:</h3><ul><li>BIOS/UEFI initializes hardware</li><li>Bootloader locates OS kernel</li><li>Kernel loads and initializes OS components</li></ul>"
      },
      {
        "question": "64. What is GRUB and its role in booting?",
        "answer": "<h3>GRUB (GRand Unified Bootloader):</h3><ul><li>Bootloader for Unix-like systems</li><li>Allows user to choose OS or kernel</li><li>Loads kernel into memory</li></ul>"
      },
      {
        "question": "65. What is the difference between a program and a process?",
        "answer": "<h3>Program:</h3>Passive entity (code)<br><h3>Process:</h3>Active entity (running program)<br><br><h3>Process has:</h3>State, program counter, stack, data section"
      },
      {
        "question": "66. What is meant by system call overhead?",
        "answer": "<h3>System Call Overhead:</h3>Time/resources consumed to switch between user and kernel modes<br><br><h3>Includes:</h3><ul><li>Mode switch</li><li>Context switch</li><li>Memory access and validation</li></ul>"
      },
      {
        "question": "67. What is meant by shell in an OS?",
        "answer": "<h3>Shell:</h3>Command interpreter between user and OS<br><br><h3>Types:</h3><ul><li>CLI-based (bash, sh)</li><li>GUI-based (desktop shells)</li></ul><br><h3>Functions:</h3>Execute commands, run scripts, launch programs"
      },
      {
        "question": "68. What is memory protection in OS?",
        "answer": "<h3>Memory Protection:</h3>Prevents processes from accessing unauthorized memory<br><br><h3>Techniques:</h3><ul><li>Base and limit registers</li><li>Paging and segmentation</li></ul>"
      },
      {
        "question": "69. What is the purpose of base and limit registers?",
        "answer": "<h3>Base Register:</h3>Holds starting address of process<br><h3>Limit Register:</h3>Defines the size of the process<br><br><h3>Combined:</h3>Ensure process only accesses its memory range"
      },
      {
        "question": "70. What are the key goals of memory management?",
        "answer": "<h3>Goals:</h3><ul><li>Efficient memory allocation</li><li>Maximize CPU usage</li><li>Enable multiprogramming</li><li>Protect memory</li></ul>"
      },
      {
        "question": "71. What is a trap instruction?",
        "answer": "<h3>Trap:</h3>Software-generated interrupt<br><br><h3>Causes:</h3><ul><li>System calls</li><li>Errors (division by zero)</li></ul><br><h3>Transfers control to OS</h3>"
      },
      {
        "question": "72. What are the types of interrupts in OS?",
        "answer": "<h3>Types:</h3><ul><li><strong>Hardware Interrupts:</strong> From devices</li><li><strong>Software Interrupts (Traps):</strong> From instructions</li><li><strong>Timer Interrupts:</strong> For CPU scheduling</li></ul>"
      },
      {
        "question": "73. What is a context switch?",
        "answer": "<h3>Context Switch:</h3>Save and restore CPU state when switching processes<br><br><h3>Involves:</h3><ul><li>Saving registers</li><li>Loading new process state</li></ul>"
      },
      {
        "question": "74. What is the kernel?",
        "answer": "<h3>Kernel:</h3>Core component of OS managing resources<br><br><h3>Responsibilities:</h3><ul><li>Process management</li><li>Memory management</li><li>Device and I/O management</li></ul>"
      },
      {
        "question": "75. What is the difference between kernel and user space?",
        "answer": "<h3>Kernel Space:</h3>Privileged mode with full access<br><h3>User Space:</h3>Restricted mode for applications<br><br><h3>Key:</h3>Separation provides protection"
      },
      {
        "question": "76. What is the difference between cooperative and preemptive multitasking?",
        "answer": "<h3>Cooperative:</h3>Process voluntarily yields CPU<br><h3>Preemptive:</h3>OS forcibly takes CPU for scheduling<br><br><h3>Preemptive is more responsive and used in modern OS</h3>"
      },
      {
        "question": "77. What is time slicing?",
        "answer": "<h3>Time Slicing:</h3>Divides CPU time into small units per process<br><br><h3>Used in:</h3>Multitasking and time-sharing systems"
      },
      {
        "question": "78. What are long-term, short-term, and medium-term schedulers?",
        "answer": "<h3>Schedulers:</h3><ul><li><strong>Long-term:</strong> Controls job admission</li><li><strong>Short-term:</strong> Selects ready process</li><li><strong>Medium-term:</strong> Swaps processes in/out</li></ul>"
      },
      {
        "question": "79. What is scheduling criteria in OS?",
        "answer": "<h3>Criteria:</h3><ul><li>CPU Utilization</li><li>Throughput</li><li>Turnaround Time</li><li>Waiting Time</li><li>Response Time</li></ul>"
      },
      {
        "question": "80. What is throughput in OS scheduling?",
        "answer": "<h3>Throughput:</h3>Number of processes completed per time unit<br><br><h3>Used to:</h3>Measure system efficiency"
      },
      {
        "question": "81. What is response time in CPU scheduling?",
        "answer": "<h3>Response Time:</h3>Time from submission of request to first response<br><br><h3>Used in:</h3>Interactive systems to measure responsiveness"
      },
      {
        "question": "82. What is turnaround time?",
        "answer": "<h3>Turnaround Time:</h3>Total time taken to execute a process<br><br><h3>Includes:</h3>Waiting + execution + I/O + scheduling delays"
      },
      {
        "question": "83. What is waiting time?",
        "answer": "<h3>Waiting Time:</h3>Time a process spends in ready queue<br><br><h3>Goal:</h3>Minimize to improve efficiency"
      },
      {
        "question": "84. What is the difference between hard and soft real-time systems?",
        "answer": "<h3>Hard Real-Time:</h3>Strict time constraints<br><h3>Soft Real-Time:</h3>Prioritizes but tolerates occasional delays"
      },
      {
        "question": "85. What is an embedded operating system?",
        "answer": "<h3>Embedded OS:</h3>Designed for specific hardware with limited resources<br><br><h3>Examples:</h3>IoT devices, routers, smart appliances"
      },
      {
        "question": "86. What is the difference between monolithic and microkernel OS?",
        "answer": "<h3>Monolithic:</h3>All OS services run in kernel mode<br><h3>Microkernel:</h3>Minimal kernel, most services in user mode<br><br><h3>Key:</h3>Microkernel is more secure and modular"
      },
      {
        "question": "87. What is an interrupt vector?",
        "answer": "<h3>Interrupt Vector:</h3>Array of pointers to ISR (Interrupt Service Routines)<br><br><h3>Used to:</h3>Handle different types of interrupts efficiently"
      },
      {
        "question": "88. What are kernel threads and user threads?",
        "answer": "<h3>User Threads:</h3>Managed by user-level libraries<br><h3>Kernel Threads:</h3>Managed by OS kernel<br><br><h3>Hybrid systems use both</h3>"
      },
      {
        "question": "89. What is the purpose of file systems in OS?",
        "answer": "<h3>File System:</h3>Manages files and directories on storage<br><br><h3>Responsibilities:</h3><ul><li>Storage allocation</li><li>Access control</li><li>File hierarchy</li></ul>"
      },
      {
        "question": "90. What are daemons in OS?",
        "answer": "<h3>Daemons:</h3>Background processes running without user interaction<br><br><h3>Examples:</h3>cron, systemd, sshd"
      },
      {
        "question": "91. What is multi-user OS?",
        "answer": "<h3>Multi-User OS:</h3>Allows multiple users to use system resources simultaneously<br><br><h3>Example:</h3>Unix, Linux"
      },
      {
        "question": "92. What are the goals of OS design?",
        "answer": "<h3>Goals:</h3><ul><li>Convenience</li><li>Efficiency</li><li>Ability to evolve</li></ul>"
      },
      {
        "question": "93. What is segmentation in memory management?",
        "answer": "<h3>Segmentation:</h3>Memory divided into logical units like code, data, stack<br><br><h3>Allows:</h3>Protection and modular programming"
      },
      {
        "question": "94. What is paging?",
        "answer": "<h3>Paging:</h3>Divides memory into fixed-size pages<br><br><h3>Benefits:</h3>No external fragmentation, simplifies allocation"
      },
      {
        "question": "95. What is the role of page table?",
        "answer": "<h3>Page Table:</h3>Maps virtual addresses to physical addresses<br><br><h3>Stored in:</h3>Main memory and accessed by MMU"
      },
      {
        "question": "96. What is the role of the Memory Management Unit (MMU)?",
        "answer": "<h3>MMU:</h3>Hardware component that translates virtual to physical addresses<br><br><h3>Enables:</h3>Virtual memory implementation"
      },
      {
        "question": "97. What is TLB (Translation Lookaside Buffer)?",
        "answer": "<h3>TLB:</h3>Cache for recent page table entries<br><br><h3>Improves:</h3>Memory access speed by reducing page table lookups"
      },
      {
        "question": "98. What is internal and external fragmentation?",
        "answer": "<h3>Internal:</h3>Unused memory within allocated blocks<br><h3>External:</h3>Scattered free space between allocations"
      },
      {
        "question": "99. What is demand paging?",
        "answer": "<h3>Demand Paging:</h3>Loads pages into memory only when needed<br><br><h3>Benefit:</h3>Reduces memory usage and improves efficiency"
      },
      {
        "question": "100. What is page fault?",
        "answer": "<h3>Page Fault:</h3>Occurs when referenced page is not in memory<br><br><h3>OS:</h3>Loads page from disk and resumes execution"
      }
]
  