using DentalClinic.Api.Data;
using DentalClinic.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace DentalClinic.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PatientsController : ControllerBase
{
    private readonly DentalClinicContext _context;

    public PatientsController(DentalClinicContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<List<Patient>>> GetPatients()
    {
        return await _context.Patients.ToListAsync();
    }
    [HttpPost]
    public async Task<ActionResult<Patient>> CreatePatient(Patient patient)
    {
        _context.Patients.Add(patient);

        await _context.SaveChangesAsync();

        return StatusCode(StatusCodes.Status201Created, patient);
    }
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeletePatient(int id)
    {
        var patient = await _context.Patients.FindAsync(id);

        if (patient is null)
        {
            return NotFound();
        }

        _context.Patients.Remove(patient);

        await _context.SaveChangesAsync();

        return NoContent();
    }
}