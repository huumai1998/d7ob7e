using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using server.Service;

namespace server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        private readonly ICustomerService service;

        public UsersController(ICustomerService service)
        {
            this.service = service;
        }
    }
}
